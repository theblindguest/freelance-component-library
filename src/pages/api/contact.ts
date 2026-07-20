import type { APIRoute } from "astro";
import { Resend } from "resend";

// On-demand: this single route runs as a Netlify Function; the rest of the site
// stays prerendered.
export const prerender = false;

// --- Config (set these in Netlify env vars; see note at bottom) ----------------
const RESEND_API_KEY = import.meta.env.RESEND_API_KEY;
const CONTACT_TO = import.meta.env.CONTACT_TO; // where enquiries are delivered
const CONTACT_FROM = import.meta.env.CONTACT_FROM; // verified sender, e.g. "Website <noreply@yourdomain.com>"

// --- Tunables ------------------------------------------------------------------
const MIN_FILL_MS = 2500; // submissions faster than this are almost certainly bots
const MAX_LINKS = 3; // messages with more links than this are dropped as spam
const RATE_MAX = 5; // max submissions…
const RATE_WINDOW_MS = 10 * 60 * 1000; // …per IP per 10 minutes

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const countLinks = (v: string) => (v.match(/https?:\/\//gi) ?? []).length;

const json = (body: unknown, status: number) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });

// Best-effort in-memory rate limit. A warm function instance keeps this Map
// between invocations, which stops the common case (one bot hammering the
// endpoint). It resets on cold starts and isn't shared across instances, so if
// you ever need a hard guarantee, back it with Netlify Blobs or Upstash.
const hits = new Map<string, number[]>();
function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > RATE_MAX;
}

export const POST: APIRoute = async ({ request, clientAddress }) => {
  if (!RESEND_API_KEY || !CONTACT_TO || !CONTACT_FROM) {
    console.error("Contact form: missing RESEND_API_KEY / CONTACT_TO / CONTACT_FROM");
    return json({ ok: false, error: "The form isn't configured yet." }, 500);
  }

  const ip =
    clientAddress ||
    request.headers.get("x-nf-client-connection-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    "unknown";

  if (rateLimited(ip)) {
    return json({ ok: false, error: "Too many messages — please try again shortly." }, 429);
  }

  let f: Record<string, string>;
  try {
    const form = await request.formData();
    f = Object.fromEntries([...form.entries()].map(([k, v]) => [k, String(v)]));
  } catch {
    return json({ ok: false, error: "Bad request." }, 400);
  }

  const { name, email, phone, subject, message, company, ts } = f;

  // Bot checks — return a fake success so bots don't learn what tripped them.
  if (company) return json({ ok: true }, 200); // honeypot filled
  if (!ts || Date.now() - Number(ts) < MIN_FILL_MS) return json({ ok: true }, 200); // too fast
  if (countLinks(message ?? "") > MAX_LINKS) return json({ ok: true }, 200); // link spam

  // Genuine validation — these errors are shown to the user.
  if (!name || !subject || !message || !isEmail(email ?? "")) {
    return json({ ok: false, error: "Please complete all required fields." }, 422);
  }

  try {
    const resend = new Resend(RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: CONTACT_FROM,
      to: CONTACT_TO,
      replyTo: email, // ← reply goes straight to the enquirer
      subject: `New enquiry: ${subject}`,
      text:
        `Name: ${name}\n` +
        `Email: ${email}\n` +
        `Phone: ${phone || "—"}\n\n` +
        `${message}\n`,
    });
    if (error) throw error;
    return json({ ok: true }, 200);
  } catch (err) {
    console.error("Resend send failed", err);
    return json(
      { ok: false, error: "Could not send — please try again or email us directly." },
      502,
    );
  }
};

/**
 * icons.ts — THE SVG ICON REPOSITORY.
 *
 * Each entry is the *inner* markup of a 24×24 icon: no `fill`, stroked with
 * `currentColor`. The surrounding <svg> wrapper (sizing, viewBox, a11y) lives
 * in Icon.astro, so entries here stay to just the paths/shapes.
 *
 * Add a new icon by dropping another entry in this map — it immediately becomes
 * available to `<Icon name="..." />` and to any component that resolves against
 * `IconName` (e.g. IconList.astro).
 */
export const icons = {
  // — pulse / EKG line with uneven, lifelike peaks
  activity: `<path d="M3 12h4l2.5-7 4 16 2.5-9H21"/>`,

  // — medal with ribbon
  award: `<circle cx="12" cy="8" r="6"/><path d="M9 14.2L7 22l5-2.5 5 2.5-2-7.8"/>`,

  // — calendar with three booked-appointment dots
  calendar: `<rect x="3.5" y="5" width="17" height="16" rx="3"/><path d="M8 3.5V7M16 3.5V7"/><path d="M3.5 10.5h17"/><path d="M8.3 15h.01M12 15h.01M15.7 15h.01"/>`,

  // — clock face, hands at ten past ten
  clock: `<circle cx="12" cy="12" r="8.5"/><path d="M12 12 9.2 10.4"/><path d="M12 12 16.3 9.5"/>`,

  // — barbell / dumbbell
  dumbbell: `<line x1="7" y1="12" x2="17" y2="12"/><line x1="5" y1="9" x2="5" y2="15"/><line x1="3" y1="10.5" x2="3" y2="13.5"/><line x1="19" y1="9" x2="19" y2="15"/><line x1="21" y1="10.5" x2="21" y2="13.5"/>`,

  // — open hand, palm facing out (manual therapy)
  hand: `<path d="M18 10V7a2 2 0 0 0-4 0v3M14 6V4a2 2 0 0 0-4 0v5M10 5V4a2 2 0 0 0-4 0v7"/><path d="M6 11a2 2 0 0 0-2 2v2a8 8 0 0 0 8 8h1a8 8 0 0 0 8-8v-3a2 2 0 0 0-4 0"/>`,

  // — soft, rounded heart
  heart: `<path d="M12 20s-6.5-4.2-6.5-9A3.5 3.5 0 0 1 12 7.5 3.5 3.5 0 0 1 18.5 11c0 4.8-6.5 9-6.5 9Z"/>`,

  // — two bone heads linked across the joint space
  joint: `<circle cx="8.5" cy="7.5" r="3.2"/><circle cx="15.5" cy="16.5" r="3.2"/><path d="M10.8 9.7l2.4 4.6"/>`,

  // — envelope with a gently curved flap
  mail: `<rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="m3.5 7.5 7.2 5a2.2 2.2 0 0 0 2.6 0l7.2-5"/>`,

  // — map pin / location
  "map-pin": `<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>`,

  // — phone handset
  phone: `<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.41 2 2 0 0 1 3.6 1.21h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.81a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>`,

  // — shield with checkmark (insurance / accreditation)
  "shield-check": `<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/>`,

  // — spinal column: gentle S-curve with vertebra rungs
  spine: `<path d="M12 3c-2 2-2 3 0 5s2 3 0 5 2 3 0 5"/><path d="M9.5 5.5h5M9 9h6M9 13h6M9.5 16.5h5"/>`,

  // — stick figure with arms and legs spread (stretch / pilates)
  stretch: `<circle cx="12" cy="4" r="1.5"/><line x1="12" y1="5.5" x2="12" y2="13"/><line x1="12" y1="8" x2="5.5" y2="5.5"/><line x1="12" y1="8" x2="18.5" y2="5.5"/><line x1="12" y1="13" x2="8" y2="19"/><line x1="12" y1="13" x2="16" y2="19"/>`,

  // — single person silhouette
  user: `<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>`,

  // — two people (team)
  users: `<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>`,

  // — bone / fracture
  bone: `<path d="M8.5 15.5 15.5 8.5"/><path d="M7.5 16.5a2 2 0 1 1-1.7-3 2 2 0 1 1 3-1.7"/><path d="M16.5 7.5a2 2 0 1 1 1.7 3 2 2 0 1 1-3 1.7"/>`,

  // — water droplet (hydration / swelling)
  droplet: `<path d="M12 3.5s6 6 6 9.8a6 6 0 0 1-12 0C6 9.5 12 3.5 12 3.5Z"/>`,

  // — two footprints
  footprints: `<path d="M8 6.5c1.2 0 1.8 1.3 1.8 3.2 0 1.6-.5 2.8-1.8 2.8S6.2 13.3 6.2 11.7C6.2 9.8 6.8 6.5 8 6.5Z"/><path d="M6.4 15.5c1.2 0 1.7 1 1.7 2s-.6 1.6-1.7 1.6S4.7 18.5 4.7 17.5s.5-2 1.7-2Z"/><path d="M16 4.5c1.2 0 1.8 1.3 1.8 3.2 0 1.6-.5 2.8-1.8 2.8S14.2 11.3 14.2 9.7C14.2 7.8 14.8 4.5 16 4.5Z"/><path d="M14.4 13.5c1.2 0 1.7 1 1.7 2s-.6 1.6-1.7 1.6-1.7-.6-1.7-1.6.5-2 1.7-2Z"/>`,

  // — arrow right (CTA / navigation)
  "arrow-right": `<path d="M5 12h14M13 6l6 6-6 6"/>`,

  /* ── Social brand marks ──────────────────────────────────────────────────
   * Unlike the icons above (outline, drawn with the wrapper's stroke), these
   * are solid glyphs, so each overrides the wrapper with fill + stroke:none. */

  // — X (formerly Twitter)
  "x-twitter": `<path fill="currentColor" stroke="none" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>`,

  // — Instagram
  instagram: `<path fill="currentColor" stroke="none" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>`,

  // — Facebook
  facebook: `<path fill="currentColor" stroke="none" d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"/>`,

  // — LinkedIn
  linkedin: `<path fill="currentColor" stroke="none" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>`,

  // — YouTube
  youtube: `<path fill="currentColor" stroke="none" d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>`,
};

export type IconName = keyof typeof icons;

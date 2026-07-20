// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import netlify from "@astrojs/netlify";

// The site stays fully static (every page is prerendered). The Netlify adapter
// is only here so that routes which opt out of prerendering — currently just the
// contact endpoint (src/pages/api/contact.ts, `export const prerender = false`) —
// run on demand as Netlify Functions.
export default defineConfig({
  site: "https://myphysio.co.uk",
  output: "static",
  adapter: netlify(),
  integrations: [sitemap()],
});

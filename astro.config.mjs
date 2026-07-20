// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// The site stays fully static (every page is prerendered).
export default defineConfig({
  site: "https://component-library.makerdigital.uk",
  output: "static",
  integrations: [sitemap()],
});

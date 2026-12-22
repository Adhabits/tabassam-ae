// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// SITE_URL  → full public URL, e.g. https://www.tabassamdecoration.ae  (used for canonical + sitemap)
// BASE_PATH → sub-folder when hosted at username.github.io/<repo>/ ; "/" on a custom domain.
// Both are set automatically by .github/workflows/deploy.yml
const site = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) || "https://www.tabassamdecoration.ae";
const base = process.env.BASE_PATH || "/";

export default defineConfig({
  site,
  base,
  trailingSlash: "always",
  build: { format: "directory", inlineStylesheets: "auto" },
  integrations: [
    sitemap({
      filter: (page) => !page.includes("/404"),
      changefreq: "monthly",
      priority: 0.7,
      serialize(item) {
        const path = new URL(item.url).pathname.replace(base === "/" ? "" : base.replace(/\/$/, ""), "");
        if (path === "/" || path === "") item.priority = 1.0;
        else if (/^\/(services|areas)\/[^/]+\/$/.test(path)) item.priority = 0.9;
        else if (/^\/(contact|services|projects)\/$/.test(path)) item.priority = 0.8;
        return item;
      },
    }),
  ],
  vite: {
    build: { chunkSizeWarningLimit: 900 },
  },
});

import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://sivashankar0398-cmyk.github.io",
  base: "/portfolio/",
  output: "static",
  trailingSlash: "always",
  integrations: [sitemap()],
  build: { format: "directory", inlineStylesheets: "always" },
});

// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";

const site = process.env.ASTRO_SITE ?? "https://replcatapp.github.io";
const base = process.env.ASTRO_BASE ?? "/";

// https://astro.build/config
export default defineConfig({
  integrations: [react()],
  output: "static",
  site,
  base,
  cacheDir: process.env.ASTRO_CACHE_DIR ?? "./node_modules/.astro",
  compressHTML: true,
});

// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";

const site = process.env.ASTRO_SITE ?? "https://fayaz07.github.io";
const base = process.env.ASTRO_BASE ?? "/mimik-website/";

// https://astro.build/config
export default defineConfig({
  integrations: [react()],
  output: "static",
  site,
  base,
  compressHTML: true,
});
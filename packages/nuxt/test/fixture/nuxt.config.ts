import heroicons from "../../dist/module.js";

export default defineNuxtConfig({
  compatibilityDate: "2026-01-01",
  heroiconsAnimated: { prefix: "Hero" },
  modules: [heroicons],
  nitro: { prerender: { routes: ["/"] } },
  telemetry: false,
});

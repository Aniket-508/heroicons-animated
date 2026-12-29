import path from "node:path";

import { defineConfig } from "vite";
import dts from "vite-plugin-dts";

const srcDir = path.resolve(import.meta.dirname, "src");

export default defineConfig({
  build: {
    emptyOutDir: true,
    lib: { entry: path.resolve(srcDir, "index.ts"), formats: ["es"] },
    minify: false,
    outDir: "dist",
    rollupOptions: {
      external: ["@builder.io/qwik"],
      output: {
        entryFileNames: "[name].js",
        preserveModules: true,
        preserveModulesRoot: srcDir,
      },
    },
    sourcemap: true,
  },
  plugins: [dts({ include: [srcDir] })],
});

import fs from "node:fs";
import path from "node:path";

import { defineConfig } from "vite";
import dts from "vite-plugin-dts";

const srcDir = path.resolve(import.meta.dirname, "src");
const iconsDir = path.resolve(srcDir, "icons");

const iconFiles = fs
  .readdirSync(iconsDir)
  .filter((file) => file.endsWith(".ts"));

const entryPoints: Record<string, string> = {
  index: path.resolve(srcDir, "index.ts"),
  ...Object.fromEntries(
    iconFiles.map((file) => [
      file.replace(".ts", ""),
      path.resolve(iconsDir, file),
    ])
  ),
};

export default defineConfig({
  esbuild: { jsx: "automatic", jsxImportSource: "hono/jsx" },
  plugins: [dts({ include: [srcDir], insertTypesEntry: true })],
  publicDir: "public",
  build: {
    lib: {
      entry: entryPoints,
      formats: ["es"],
      fileName: (_format, entryName) => `${entryName}.js`,
    },
    rollupOptions: {
      external: ["hono/jsx", "hono/jsx/jsx-runtime", "motion"],
      output: {
        preserveModules: true,
        preserveModulesRoot: srcDir,
        entryFileNames: (chunkInfo) =>
          chunkInfo.name === "index"
            ? "index.js"
            : `icons/${chunkInfo.name}.js`,
        chunkFileNames: "chunks/[name]-[hash].js",
      },
    },
    outDir: "dist",
    emptyOutDir: true,
    sourcemap: true,
  },
});

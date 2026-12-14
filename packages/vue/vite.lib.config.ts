import fs from "node:fs";
import path from "node:path";

import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";
import dts from "vite-plugin-dts";

const srcDir = path.resolve(import.meta.dirname, "src");
const iconsDir = path.resolve(srcDir, "icons");

const iconFiles = fs
  .readdirSync(iconsDir)
  .filter(
    (file) =>
      file.endsWith(".vue") && file !== "index.ts" && file !== "types.ts"
  );

const entryPoints: Record<string, string> = {
  index: path.resolve(srcDir, "index.ts"),
  ...Object.fromEntries(
    iconFiles.map((file) => [
      file.replace(".vue", ""),
      path.resolve(iconsDir, file),
    ])
  ),
};

export default defineConfig({
  plugins: [
    vue(),
    dts({
      include: [srcDir],
      exclude: ["node_modules"],
      insertTypesEntry: true,
      tsconfigPath: "./tsconfig.lib.json",
    }),
  ],
  resolve: {
    alias: { "@": srcDir },
  },
  build: {
    lib: {
      entry: entryPoints,
      formats: ["es"],
      fileName: (_format, entryName) => `${entryName}.js`,
    },
    rollupOptions: {
      external: ["vue", "motion-v", "clsx", "tailwind-merge"],
      output: {
        preserveModules: true,
        preserveModulesRoot: srcDir,
        entryFileNames: (chunkInfo) => {
          if (chunkInfo.name === "index") return "index.js";
          return `icons/${chunkInfo.name}.js`;
        },
        chunkFileNames: "chunks/[name]-[hash].js",
      },
    },
    outDir: "dist",
    emptyOutDir: true,
    sourcemap: true,
  },
});

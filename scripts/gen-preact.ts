/**
 * Generates @heroicons-animated/preact with a dual animation engine:
 *   mode="css"    (default) — CSS keyframes via the shipped stylesheet
 *   mode="motion"           — Motion's DOM `animate()` (dynamic import)
 * Also brings preact back in sync with the full 316-icon set.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

import { cssStylesheet, loadIcons, neutralValue } from "./lib/gen";
import type { Node } from "./lib/gen";

const PKG_DIR = path.join(process.cwd(), "packages/preact");
const SRC_DIR = path.join(PKG_DIR, "src");
const ICONS_DIR = path.join(SRC_DIR, "icons");
const PUBLIC_DIR = path.join(PKG_DIR, "public");

const nodeToPreact = (nodes: Node[]): string =>
  nodes
    .map(
      ([tag, attrs]) =>
        `        <${tag} ${Object.entries(attrs)
          .map(
            ([k, v]) =>
              `${k}="${v.replaceAll("&", "&amp;").replaceAll('"', "&quot;")}"`
          )
          .join(" ")} />`
    )
    .join("\n");

const iconFile = (
  name: string,
  pascal: string,
  nodes: Node[],
  anim: { prop: string; keyframes: number[]; duration: number }
): string => {
  const keyframes = JSON.stringify(anim.keyframes);
  const neutral = neutralValue(anim.prop);
  const component = `${pascal}Icon`;

  return `import type { JSX } from "preact";
import { useRef } from "preact/hooks";
import { cn } from "@/lib/utils";

export interface ${component}Handle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface ${component}Props extends JSX.HTMLAttributes<HTMLDivElement> {
  size?: number;
  mode?: "css" | "motion";
}

const PROP = ${JSON.stringify(anim.prop)};
const KEYFRAMES = ${keyframes};
const DURATION = ${anim.duration};
const NEUTRAL = ${neutral};

// motion is an optional peer, needed only in motion mode: load it on demand.
const runMotion = async (svg: SVGSVGElement, state: "animate" | "normal") => {
  const { animate } = await import("motion");
  const values =
    state === "animate" ? { [PROP]: KEYFRAMES } : { [PROP]: NEUTRAL };
  animate(svg, values, {
    duration: state === "animate" ? DURATION : 0.2,
  });
};

const ${component} = ({
  className,
  size = 28,
  mode = "css",
  onMouseEnter,
  onMouseLeave,
  ...props
}: ${component}Props) => {
  const svgRef = useRef<SVGSVGElement>(null);

  const run = (state: "animate" | "normal") => {
    if (mode !== "motion" || !svgRef.current) return;
    runMotion(svgRef.current, state);
  };

  const handleMouseEnter = (event: JSX.TargetedMouseEvent<HTMLDivElement>) => {
    run("animate");
    onMouseEnter?.(event);
  };

  const handleMouseLeave = (event: JSX.TargetedMouseEvent<HTMLDivElement>) => {
    run("normal");
    onMouseLeave?.(event);
  };

  return (
    <div
      className={cn("heroicon", \`heroicon-${name}\`, className)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      <svg
        ref={svgRef}
        fill="none"
        height={size}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
        width={size}
        xmlns="http://www.w3.org/2000/svg"
      >
${nodeToPreact(nodes)}
      </svg>
    </div>
  );
};

${component}.displayName = "${component}";

export { ${component} };
`;
};

const main = () => {
  const icons = loadIcons();

  rmSync(SRC_DIR, { recursive: true, force: true });
  mkdirSync(ICONS_DIR, { recursive: true });
  mkdirSync(PUBLIC_DIR, { recursive: true });

  writeFileSync(
    path.join(PUBLIC_DIR, "heroicons-animated.css"),
    cssStylesheet(icons)
  );

  for (const icon of icons) {
    writeFileSync(
      path.join(ICONS_DIR, `${icon.name}.tsx`),
      iconFile(icon.name, icon.pascal, icon.node, icon.animation)
    );
  }

  const barrel = icons
    .map((i) => `export { ${i.pascal}Icon } from "./icons/${i.name}";`)
    .join("\n");
  writeFileSync(path.join(SRC_DIR, "index.ts"), `${barrel}\n`);

  // Keep the shared cn util.
  mkdirSync(path.join(SRC_DIR, "lib"), { recursive: true });
  writeFileSync(
    path.join(SRC_DIR, "lib", "utils.ts"),
    `import type { ClassValue } from "clsx";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));
`
  );

  // Framer Motion's dom types reference the non-standard HTMLWebViewElement.
  writeFileSync(
    path.join(SRC_DIR, "global.d.ts"),
    `// oxlint-disable-next-line typescript/no-empty-interface, typescript/no-empty-object-type -- global shim; must stay an interface to merge with @types/react's identical declaration
interface HTMLWebViewElement extends HTMLElement {}
`
  );

  // vite.config.ts (with publicDir for the CSS stylesheet)
  writeFileSync(
    path.join(PKG_DIR, "vite.config.ts"),
    `import fs from "node:fs";
import path from "node:path";
import { preact } from "@preact/preset-vite";
import { defineConfig } from "vite";
import dts from "vite-plugin-dts";

const srcDir = path.resolve(import.meta.dirname, "src");
const iconsDir = path.resolve(srcDir, "icons");

const iconFiles = fs
  .readdirSync(iconsDir)
  .filter((file) => file.endsWith(".tsx") && file !== "index.ts");

const entryPoints: Record<string, string> = {
  index: path.resolve(srcDir, "index.ts"),
  ...Object.fromEntries(
    iconFiles.map((file) => [file.replace(".tsx", ""), path.resolve(iconsDir, file)]),
  ),
};

export default defineConfig({
  plugins: [
    preact(),
    dts({
      include: [srcDir],
      exclude: ["node_modules"],
      insertTypesEntry: true,
      tsconfigPath: "./tsconfig.json",
    }),
  ],
  publicDir: "public",
  resolve: {
    alias: { "@": srcDir },
  },
  build: {
    lib: {
      entry: entryPoints,
      formats: ["es"],
      fileName: (_format, entryName) => \`\${entryName}.js\`,
    },
    rollupOptions: {
      external: [
        "preact",
        "preact/hooks",
        "preact/jsx-runtime",
        "clsx",
        "tailwind-merge",
        "motion",
      ],
      output: {
        preserveModules: true,
        preserveModulesRoot: srcDir,
        entryFileNames: (chunkInfo) =>
          chunkInfo.name === "index" ? "index.js" : \`icons/\${chunkInfo.name}.js\`,
        chunkFileNames: "chunks/[name]-[hash].js",
      },
    },
    outDir: "dist",
    emptyOutDir: true,
    sourcemap: true,
  },
});
`
  );

  // package.json: add CSS export + optional motion peer.
  const pkgPath = path.join(PKG_DIR, "package.json");
  const pkg = JSON.parse(readFileSync(pkgPath, "utf-8")) as Record<string, any>;
  pkg.exports = {
    ".": {
      types: "./dist/index.d.ts",
      import: "./dist/index.js",
      default: "./dist/index.js",
    },
    "./heroicons-animated.css": "./dist/heroicons-animated.css",
    "./*": {
      types: "./dist/icons/*.d.ts",
      import: "./dist/icons/*.js",
      default: "./dist/icons/*.js",
    },
  };
  pkg.peerDependencies = { preact: "^10.0.0", motion: "^11.0.0 || ^12.0.0" };
  pkg.peerDependenciesMeta = { motion: { optional: true } };
  writeFileSync(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`);

  console.log(`Generated preact package (css + motion): ${icons.length} icons`);
};

main();

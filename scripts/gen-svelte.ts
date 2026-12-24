/**
 * Generates @heroicons-animated/svelte with a dual animation engine:
 *   mode="css"    (default) — CSS keyframes, zero animation dependencies
 *   mode="motion"           — Motion's DOM `animate()` (JS)
 * Icons live in src/lib/icons; the barrel is src/lib/index.ts (svelte-package
 * builds from src/lib).
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

import { cssProp, isTransformProp, loadIcons, neutralValue } from "./lib/gen";
import type { Node } from "./lib/gen";
import { hasStates } from "./lib/states";

const PKG_DIR = path.join(process.cwd(), "packages/svelte");
const ICONS_DIR = path.join(PKG_DIR, "src/lib/icons");

const nodeToSvelte = (nodes: Node[]): string =>
  nodes
    .map(
      ([tag, attrs]) =>
        `    <${tag} ${Object.entries(attrs)
          .map(
            ([k, v]) =>
              `${k}="${v.replaceAll("&", "&amp;").replaceAll('"', "&quot;")}"`
          )
          .join(" ")} />`
    )
    .join("\n");

const cssBlock = (
  name: string,
  anim: { prop: string; keyframes: number[]; duration: number }
): string => {
  const n = anim.keyframes.length > 1 ? anim.keyframes.length : 2;
  const steps: string[] = [];
  for (let i = 0; i < n; i += 1) {
    const value = anim.keyframes[Math.min(i, anim.keyframes.length - 1)];
    const pct = Math.round((i / (n - 1)) * 100);
    const decl = isTransformProp(anim.prop)
      ? `transform: ${cssProp(anim.prop, value)}`
      : `${anim.prop}: ${value}`;
    steps.push(`    ${pct}% { ${decl}; }`);
  }
  const kf = `heroicon-${name}`;
  return `  .icon-svg.animate { animation: ${kf} ${anim.duration}s ease-in-out; }
  @keyframes ${kf} {
${steps.join("\n")}
  }`;
};

const iconFile = (
  name: string,
  nodes: Node[],
  anim: { prop: string; keyframes: number[]; duration: number }
): string => {
  const keyframes = JSON.stringify(anim.keyframes);
  const neutral = neutralValue(anim.prop);
  const states = hasStates(name);
  const drawing = nodeToSvelte(nodes);

  return `<script lang="ts">
  import { untrack } from "svelte";
${states ? '  import type { IconState } from "../icon-state.js";\n' : ""}  import { attachTrigger } from "../icon-trigger.js";
${states ? `  import { states } from "../states/${name}.js";\n` : ""}  import type { IconProps } from "./types.js";

  let {
    color = "currentColor",
    size = 28,
    strokeWidth = 1.5,
    animate: animateProp = false,
    mode = "css",
    trigger = "hover",${states ? '\n    state: iconState = "idle",' : ""}
    class: className = "",
    ...restProps
  }: IconProps${states ? " & { state?: IconState }" : ""} = $props();

  let isPlaying = $state(false);
  let shouldAnimate = $derived(${states ? 'iconState === "idle" && ' : ""}(animateProp || isPlaying));

  const PROP = ${JSON.stringify(anim.prop)};
  const KEYFRAMES = ${keyframes};
  const DURATION = ${anim.duration};
  const NEUTRAL = ${neutral};

  let root: HTMLDivElement;
  let svgElement: SVGSVGElement;

  const run = async (state: "animate" | "normal") => {
    if (mode !== "motion" || !svgElement) return;
    const { animate } = await import("motion");
    const values =
      state === "animate"
        ? { [PROP]: KEYFRAMES }
        : { [PROP]: NEUTRAL };
    animate(svgElement, values, { duration: state === "animate" ? DURATION : 0.2 });
  };

  const icon = {
    start: () => {
      isPlaying = true;
      run("animate");
    },
    stop: () => {
      isPlaying = false;
      run("normal");
    },
  };

  $effect(() => {
    const chosen = trigger;
    return untrack(() => attachTrigger(root, chosen, icon${states ? ', () => iconState !== "idle"' : ""}));
  });

  $effect(() => {
    if (animateProp${states ? ' && iconState === "idle"' : ""}) run("animate");
  });${
    states
      ? `

  $effect(() => {
    if (iconState !== "idle") untrack(icon.stop);
  });`
      : ""
  }
</script>

<div
  {...restProps}
  class={className}
  bind:this={root}
  aria-label="${name}"
  role="img"
>
  <svg
    bind:this={svgElement}
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    stroke-width={strokeWidth}
    stroke-linecap="round"
    stroke-linejoin="round"
    class="icon-svg"
    class:animate={mode === "css" && shouldAnimate}
    style:transform-box="fill-box"
    style:transform-origin="center"
  >
${
  states
    ? `    {#if iconState === "idle"}
${drawing}
    {:else}
      <g>{@html states[iconState]}</g>
    {/if}`
    : drawing
}
  </svg>
</div>

<style>
  div {
    display: inline-block;
  }

  .icon-svg {
    transform-box: fill-box;
    transform-origin: center;
  }

${cssBlock(name, anim)}
</style>
`;
};

const main = () => {
  const icons = loadIcons();

  rmSync(ICONS_DIR, { recursive: true, force: true });
  mkdirSync(ICONS_DIR, { recursive: true });

  for (const icon of icons) {
    writeFileSync(
      path.join(ICONS_DIR, `${icon.name}.svelte`),
      iconFile(icon.name, icon.node, icon.animation)
    );
  }

  writeFileSync(
    path.join(ICONS_DIR, "types.ts"),
    `import type { HTMLAttributes } from "svelte/elements";

import type { IconTrigger } from "../icon-trigger.js";

export interface IconProps extends HTMLAttributes<HTMLDivElement> {
  color?: string;
  size?: number;
  strokeWidth?: number;
  animate?: boolean;
  mode?: "css" | "motion";
  /** What plays the icon by itself. */
  trigger?: IconTrigger;
}
`
  );

  // Barrel at src/lib/index.ts (svelte-package source root).
  const named = icons
    .flatMap((i) => [
      `export { default as ${i.pascal} } from "./icons/${i.name}.svelte";`,
      `export { default as ${i.pascal}Icon } from "./icons/${i.name}.svelte";`,
    ])
    .join("\n");

  const iconNames = icons.map((i) => `  | "${i.name}"`).join("\n");

  writeFileSync(
    path.join(PKG_DIR, "src/lib/index.ts"),
    `${named}
export type { IconState } from "./icon-state.js";
export type { IconTrigger } from "./icon-trigger.js";
export type { IconProps } from "./icons/types.js";
export type IconName =
${iconNames};
`
  );

  // Remove the stale barrel outside lib/.
  rmSync(path.join(PKG_DIR, "src/index.ts"), { force: true });

  // Framer Motion's dom types reference the non-standard HTMLWebViewElement.
  writeFileSync(
    path.join(PKG_DIR, "src/global.d.ts"),
    `// oxlint-disable-next-line typescript/no-empty-interface, typescript/no-empty-object-type -- global shim; must stay an interface to merge with @types/react's identical declaration
interface HTMLWebViewElement extends HTMLElement {}
`
  );

  // Update package.json: keep motion as an optional peer (motion mode only).
  const pkgPath = path.join(PKG_DIR, "package.json");
  const pkg = JSON.parse(readFileSync(pkgPath, "utf-8")) as Record<string, any>;
  pkg.peerDependencies = { svelte: "^5.0.0", motion: "^11.0.0 || ^12.0.0" };
  pkg.peerDependenciesMeta = { motion: { optional: true } };
  pkg.scripts = {
    ...pkg.scripts,
    "type-check": "svelte-check --tsconfig ./tsconfig.json",
  };
  pkg.devDependencies = {
    motion: "^12.0.0",
    ...pkg.devDependencies,
  };
  writeFileSync(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`);

  console.log(`Generated svelte package (css + motion): ${icons.length} icons`);
};

main();

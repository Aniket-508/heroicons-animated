<script lang="ts">
  import { untrack } from "svelte";
  import type { IconState } from "../icon-state.js";
  import { attachTrigger } from "../icon-trigger.js";
  import { states } from "../states/document-text.js";
  import type { IconProps } from "./types.js";

  let {
    color = "currentColor",
    size = 28,
    strokeWidth = 1.5,
    animate: animateProp = false,
    mode = "css",
    trigger = "hover",
    state: iconState = "idle",
    class: className = "",
    ...restProps
  }: IconProps & { state?: IconState } = $props();

  let isPlaying = $state(false);
  let shouldAnimate = $derived(iconState === "idle" && (animateProp || isPlaying));

  const PROP = "scale";
  const KEYFRAMES = [1,1.06,1];
  const DURATION = 0.4;
  const NEUTRAL = 1;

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
    return untrack(() => attachTrigger(root, chosen, icon, () => iconState !== "idle"));
  });

  $effect(() => {
    if (animateProp && iconState === "idle") run("animate");
  });

  $effect(() => {
    if (iconState !== "idle") untrack(icon.stop);
  });
</script>

<div
  {...restProps}
  class={className}
  bind:this={root}
  aria-label="document-text"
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
    {#if iconState === "idle"}
    <path d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
    <path d="M8.25 12.75h7.5" />
    <path d="M8.25 15.75H12" />
    {:else}
      <g>{@html states[iconState]}</g>
    {/if}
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

  .icon-svg.animate { animation: heroicon-document-text 0.4s ease-in-out; }
  @keyframes heroicon-document-text {
    0% { transform: scale(1); }
    50% { transform: scale(1.06); }
    100% { transform: scale(1); }
  }
</style>

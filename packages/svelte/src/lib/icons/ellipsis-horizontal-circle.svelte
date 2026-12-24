<script lang="ts">
  import { untrack } from "svelte";
  import { attachTrigger } from "../icon-trigger.js";
  import type { IconProps } from "./types.js";

  let {
    color = "currentColor",
    size = 28,
    strokeWidth = 1.5,
    animate: animateProp = false,
    mode = "css",
    trigger = "hover",
    class: className = "",
    ...restProps
  }: IconProps = $props();

  let isPlaying = $state(false);
  let shouldAnimate = $derived((animateProp || isPlaying));

  const PROP = "scale";
  const KEYFRAMES = [1,1.2,1];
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
    return untrack(() => attachTrigger(root, chosen, icon));
  });

  $effect(() => {
    if (animateProp) run("animate");
  });
</script>

<div
  {...restProps}
  class={className}
  bind:this={root}
  aria-label="ellipsis-horizontal-circle"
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
    <path d="M8.625 12C8.625 12.2071 8.45711 12.375 8.25 12.375C8.04289 12.375 7.875 12.2071 7.875 12C7.875 11.7929 8.04289 11.625 8.25 11.625C8.45711 11.625 8.625 11.7929 8.625 12ZM8.625 12H8.25" />
    <path d="M12.375 12C12.375 12.2071 12.2071 12.375 12 12.375C11.7929 12.375 11.625 12.2071 11.625 12C11.625 11.7929 11.7929 11.625 12 11.625C12.2071 11.625 12.375 11.7929 12.375 12ZM12.375 12H12" />
    <path d="M16.125 12C16.125 12.2071 15.9571 12.375 15.75 12.375C15.5429 12.375 15.375 12.2071 15.375 12C15.375 11.7929 15.5429 11.625 15.75 11.625C15.9571 11.625 16.125 11.7929 16.125 12ZM16.125 12H15.75" />
    <path d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" />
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

  .icon-svg.animate { animation: heroicon-ellipsis-horizontal-circle 0.4s ease-in-out; }
  @keyframes heroicon-ellipsis-horizontal-circle {
    0% { transform: scale(1); }
    50% { transform: scale(1.2); }
    100% { transform: scale(1); }
  }
</style>

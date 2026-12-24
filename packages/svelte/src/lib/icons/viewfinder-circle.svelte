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
  aria-label="viewfinder-circle"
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
    <path d="M7.5 3.75H6C4.75736 3.75 3.75 4.75736 3.75 6V7.5" />
    <path d="M16.5 3.75H18C19.2426 3.75 20.25 4.75736 20.25 6V7.5" />
    <path d="M20.25 16.5V18C20.25 19.2426 19.2426 20.25 18 20.25H16.5" />
    <path d="M7.5 20.25H6C4.75736 20.25 3.75 19.2426 3.75 18V16.5" />
    <path d="M15 12C15 13.6569 13.6569 15 12 15C10.3431 15 9 13.6569 9 12C9 10.3431 10.3431 9 12 9C13.6569 9 15 10.3431 15 12Z" />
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

  .icon-svg.animate { animation: heroicon-viewfinder-circle 0.4s ease-in-out; }
  @keyframes heroicon-viewfinder-circle {
    0% { transform: scale(1); }
    50% { transform: scale(1.06); }
    100% { transform: scale(1); }
  }
</style>

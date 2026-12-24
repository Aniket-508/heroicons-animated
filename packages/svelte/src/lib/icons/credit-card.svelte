<script lang="ts">
  import { untrack } from "svelte";
  import type { IconState } from "../icon-state.js";
  import { attachTrigger } from "../icon-trigger.js";
  import { states } from "../states/credit-card.js";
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
  aria-label="credit-card"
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
    <path d="M2.25 8.25h19.5M2.25 9h19.5M4.5 19.5h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z" />
    <path d="M5.25 14.25h6" />
    <path d="M5.25 16.5h3" />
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

  .icon-svg.animate { animation: heroicon-credit-card 0.4s ease-in-out; }
  @keyframes heroicon-credit-card {
    0% { transform: scale(1); }
    50% { transform: scale(1.06); }
    100% { transform: scale(1); }
  }
</style>

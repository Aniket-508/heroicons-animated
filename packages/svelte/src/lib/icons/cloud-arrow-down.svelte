<script lang="ts">
  import { untrack } from "svelte";
  import type { IconState } from "../icon-state.js";
  import { attachTrigger } from "../icon-trigger.js";
  import { states } from "../states/cloud-arrow-down.js";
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

  const PROP = "translateY";
  const KEYFRAMES = [0,2,0];
  const DURATION = 0.5;
  const NEUTRAL = 0;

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
  aria-label="cloud-arrow-down"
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
    <path d="M6.75 19.5a4.5 4.5 0 0 1-1.41-8.775 5.25 5.25 0 0 1 10.233-2.33 3 3 0 0 1 3.758 3.848A3.752 3.752 0 0 1 18 19.5H6.75Z" />
    <path d="M12 9.75v6.75m0 0-3-3m3 3 3-3" />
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

  .icon-svg.animate { animation: heroicon-cloud-arrow-down 0.5s ease-in-out; }
  @keyframes heroicon-cloud-arrow-down {
    0% { transform: translateY(0px); }
    50% { transform: translateY(2px); }
    100% { transform: translateY(0px); }
  }
</style>

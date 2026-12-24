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
  aria-label="cog"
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
    <path d="M4.50073 11.9993C4.50073 16.1414 7.8586 19.4993 12.0007 19.4993C16.1429 19.4993 19.5007 16.1414 19.5007 11.9993M4.50073 11.9993C4.50073 7.85712 7.8586 4.49925 12.0007 4.49925C16.1429 4.49926 19.5007 7.85712 19.5007 11.9993M4.50073 11.9993L3.00073 11.9993M19.5007 11.9993L21.0007 11.9993M19.5007 11.9993L12.0007 11.9993M3.54329 15.0774L4.95283 14.5644M19.0482 9.43411L20.4578 8.92108M5.1062 17.785L6.25527 16.8208M17.7459 7.17897L18.895 6.21479M7.50064 19.7943L8.25064 18.4952M15.7506 5.50484L16.5006 4.2058M10.4378 20.8633L10.6983 19.386M13.303 4.61393L13.5635 3.13672M13.5635 20.8633L13.303 19.3861M10.6983 4.61397L10.4378 3.13676M16.5007 19.7941L15.7507 18.4951M7.50068 4.20565L12.0007 11.9993M18.8952 17.7843L17.7461 16.8202M6.25542 7.17835L5.10635 6.21417M20.458 15.0776L19.0485 14.5646M4.95308 9.43426L3.54354 8.92123M12.0007 11.9993L8.25073 18.4944" />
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

  .icon-svg.animate { animation: heroicon-cog 0.4s ease-in-out; }
  @keyframes heroicon-cog {
    0% { transform: scale(1); }
    50% { transform: scale(1.06); }
    100% { transform: scale(1); }
  }
</style>

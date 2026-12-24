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

  const PROP = "y";
  const KEYFRAMES = [0,0.5,0];
  const DURATION = 0.3;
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
  aria-label="clipboard"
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
    <path d="M15.6657 3.88789C15.3991 2.94272 14.5305 2.25 13.5 2.25H10.5C9.46954 2.25 8.60087 2.94272 8.33426 3.88789M15.6657 3.88789C15.7206 4.0825 15.75 4.28782 15.75 4.5V4.5C15.75 4.91421 15.4142 5.25 15 5.25H9C8.58579 5.25 8.25 4.91421 8.25 4.5V4.5C8.25 4.28782 8.27937 4.0825 8.33426 3.88789" />
    <path d="M15.6657 3.88789C16.3119 3.93668 16.9545 3.99828 17.5933 4.07241C18.6939 4.20014 19.5 5.149 19.5 6.25699V19.5C19.5 20.7426 18.4926 21.75 17.25 21.75H6.75C5.50736 21.75 4.5 20.7426 4.5 19.5V6.25699C4.5 5.149 5.30608 4.20014 6.40668 4.07241C7.04547 3.99828 7.68808 3.93668 8.33426 3.88789" />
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

  .icon-svg.animate { animation: heroicon-clipboard 0.3s ease-in-out; }
  @keyframes heroicon-clipboard {
    0% { transform: translateY(0px); }
    50% { transform: translateY(0.5px); }
    100% { transform: translateY(0px); }
  }
</style>

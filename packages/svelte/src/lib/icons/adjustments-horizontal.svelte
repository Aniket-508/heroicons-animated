<script lang="ts">
  import type { IconProps } from "./types.js";

  let {
    color = "currentColor",
    size = 28,
    strokeWidth = 1.5,
    animate: animateProp = false,
    mode = "css",
    class: className = "",
    ...restProps
  }: IconProps = $props();

  let isHovered = $state(false);
  let shouldAnimate = $derived(animateProp || isHovered);

  const PROP = "scale";
  const KEYFRAMES = [1,1.06,1];
  const DURATION = 0.4;
  const NEUTRAL = 1;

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

  const handleMouseEnter = () => {
    isHovered = true;
    run("animate");
  };

  const handleMouseLeave = () => {
    isHovered = false;
    run("normal");
  };

  $effect(() => {
    if (animateProp) run("animate");
  });
</script>

<div
  {...restProps}
  class={className}
  onmouseenter={handleMouseEnter}
  onmouseleave={handleMouseLeave}
  aria-label="adjustments-horizontal"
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
    <line x1="10.5" x2="20.25" y1="6" y2="6" />
    <line x1="3.75" x2="7.5" y1="6" y2="6" />
    <circle cx="9" cy="6" fill="none" r="1.5" />
    <line x1="16.5" x2="20.25" y1="12" y2="12" />
    <line x1="3.75" x2="13.5" y1="12" y2="12" />
    <circle cx="15" cy="12" fill="none" r="1.5" />
    <line x1="10.5" x2="20.25" y1="18" y2="18" />
    <line x1="3.75" x2="7.5" y1="18" y2="18" />
    <circle cx="9" cy="18" fill="none" r="1.5" />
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

  .icon-svg.animate { animation: heroicon-adjustments-horizontal 0.4s ease-in-out; }
  @keyframes heroicon-adjustments-horizontal {
    0% { transform: scale(1); }
    50% { transform: scale(1.06); }
    100% { transform: scale(1); }
  }
</style>

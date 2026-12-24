<template>
  <div
    ref="rootRef"
    :class="className"
    v-bind="$attrs"
  >
    <svg
      ref="svgRef"
      xmlns="http://www.w3.org/2000/svg"
      :width="size"
      :height="size"
      viewBox="0 0 24 24"
      fill="none"
      :stroke="color"
      :stroke-width="strokeWidth"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <g v-if="state !== 'idle'" v-html="states[state]" />
      <template v-else>
        <path
          ref="shackleRef"
          d="M16.5 10.5V6.75C16.5 4.26472 14.4853 2.25 12 2.25C9.51472 2.25 7.5 4.26472 7.5 6.75V10.5"
        />
        <path
          d="M6.75 21.75H17.25C18.4926 21.75 19.5 20.7426 19.5 19.5V12.75C19.5 11.5074 18.4926 10.5 17.25 10.5H6.75C5.50736 10.5 4.5 11.5074 4.5 12.75V19.5C4.5 20.7426 5.50736 21.75 6.75 21.75Z"
        />
      </template>
    </svg>
  </div>
</template>

<script lang="ts">
  export default {
    name: "LockClosedIcon",
  };
</script>

<script setup lang="ts">
  import { useMotion } from "../motion";
  import { ref, watch } from "vue";
  import { useIconTrigger } from "../use-icon-trigger";
  import type { IconTrigger } from "../icon-trigger";
  import type { IconState } from "../icon-state";
  import { states } from "../states/lock-closed";

  export interface Props {
    size?: number;
    class?: string;
    color?: string;
    strokeWidth?: number | string;
    /** What plays the icon by itself. */
    trigger?: IconTrigger;
    /** What the icon shows; while it isn't idle, nothing else plays the icon. */
    state?: IconState;
  }

  const {
    size = 28,
    class: className,
    color = "currentColor",
    strokeWidth = 1.5,
    trigger = "hover",
    state = "idle",
  } = defineProps<Props>();

  const rootRef = ref<HTMLDivElement | null>(null);

  const svgVariants = {
    normal: { rotate: 0, scale: 1 },
    animate: {
      rotate: [-3, 2, -2, 1, 0],
      scale: [1, 1.02, 0.98, 1],
      transition: { duration: 0.5, ease: "easeInOut" },
    },
  };

  const shackleVariants = {
    normal: { y: 0 },
    animate: {
      y: [0, -1, 0],
      transition: { duration: 0.3, ease: "easeInOut" },
    },
  };

  const svgRef = ref<SVGSVGElement | null>(null);
  const shackleRef = ref<SVGPathElement | null>(null);
  const svgMotion = useMotion(svgRef, {
    initial: svgVariants.normal,
    enter: svgVariants.normal,
  });
  const shackleMotion = useMotion(shackleRef, {
    initial: shackleVariants.normal,
    enter: shackleVariants.normal,
  });


  const startAnimation = () => {
    if (state !== "idle") return;
    svgMotion.apply(svgVariants.animate);
    shackleMotion.apply(shackleVariants.animate);
  };

  const stopAnimation = () => {
    svgMotion.apply(svgVariants.normal);
    shackleMotion.apply(shackleVariants.normal);
  };

  const { setControlled } = useIconTrigger(rootRef, () => trigger, {
    start: startAnimation,
    stop: stopAnimation,
  });

  watch(
    () => state,
    (shown) => {
      if (shown !== "idle") stopAnimation();
    }
  );

  defineExpose({
    startAnimation,
    stopAnimation,
    setControlled,
  });
</script>

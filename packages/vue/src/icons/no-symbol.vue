<template>
  <div
    ref="rootRef"
    :class="className"
    v-bind="$attrs"
  >
    <svg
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
      <g ref="circleRef" style="transform-origin: center center">
        <path
          d="M18.364 18.364A9 9 0 0 0 5.636 5.636m12.728 12.728A9 9 0 0 1 5.636 5.636"
        />
      </g>
      <path ref="lineRef" d="M18.364 18.364L5.636 5.636" />
    </svg>
  </div>
</template>

<script lang="ts">
  export default {
    name: "NoSymbolIcon",
  };
</script>

<script setup lang="ts">
  import { useMotion } from "../motion";
  import { ref } from "vue";
  import { useIconTrigger } from "../use-icon-trigger";
  import type { IconTrigger } from "../icon-trigger";

  export interface Props {
    size?: number;
    class?: string;
    color?: string;
    strokeWidth?: number | string;
    /** What plays the icon by itself. */
    trigger?: IconTrigger;
  }

  const {
    size = 28,
    class: className,
    color = "currentColor",
    strokeWidth = 1.5,
    trigger = "hover",
  } = defineProps<Props>();

  const rootRef = ref<HTMLDivElement | null>(null);

  const circleVariants = {
    normal: { scale: 1 },
    animate: {
      scale: [1, 1.1, 1],
      transition: { duration: 0.4, ease: "easeInOut" },
    },
  };

  const lineVariants = {
    normal: { pathLength: 1, opacity: 1 },
    animate: {
      pathLength: [0, 1],
      pathOffset: [1, 0],
      opacity: [0, 1],
      transition: { duration: 0.3, ease: "easeOut" },
    },
  };

  const circleRef = ref<SVGGElement | null>(null);
  const lineRef = ref<SVGPathElement | null>(null);
  const circleMotion = useMotion(circleRef, {
    initial: circleVariants.normal,
    enter: circleVariants.normal,
  });
  const lineMotion = useMotion(lineRef, {
    initial: lineVariants.normal,
    enter: lineVariants.normal,
  });


  const startAnimation = () => {
    circleMotion.apply(circleVariants.animate);
    lineMotion.apply(lineVariants.animate);
  };

  const stopAnimation = () => {
    circleMotion.apply(circleVariants.normal);
    lineMotion.apply(lineVariants.normal);
  };

  const { setControlled } = useIconTrigger(rootRef, () => trigger, {
    start: startAnimation,
    stop: stopAnimation,
  });

  defineExpose({
    startAnimation,
    stopAnimation,
    setControlled,
  });
</script>

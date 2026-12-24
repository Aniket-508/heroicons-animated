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
      <path
        ref="circleRef"
        d="M5.636 5.636a9 9 0 1 0 12.728 0"
        style="transform-origin: center center"
      />
      <path ref="lineRef" d="M12 3v9" />
    </svg>
  </div>
</template>

<script lang="ts">
  export default {
    name: "PowerIcon",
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
    normal: { opacity: 1, scale: 1 },
    animate: {
      opacity: [0.5, 1, 0.5, 1],
      scale: [1, 1.05, 1],
      transition: {
        duration: 0.5,
        ease: "easeInOut",
      },
    },
  };

  const lineVariants = {
    normal: { y: 0 },
    animate: {
      y: [0, -2, 0],
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    },
  };

  const circleRef = ref<SVGPathElement | null>(null);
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

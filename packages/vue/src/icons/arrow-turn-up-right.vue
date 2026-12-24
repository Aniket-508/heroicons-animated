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
      <path d="m16.49 12 3.75-3.751m0 0-3.75-3.75m3.75 3.75H3.74V19.5" />
    </svg>
  </div>
</template>

<script lang="ts">
  export default {
    name: "ArrowTurnUpRightIcon",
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

  const stretchVariants = {
    normal: { scaleX: 1, x: 0 },
    animate: {
      scaleX: [1, 1.15, 1],
      x: [0, 2, 0],
      transition: {
        duration: 0.45,
        ease: "easeInOut",
      },
    },
  };

  const svgRef = ref<SVGSVGElement>();
  const motionInstance = useMotion(svgRef, {
    initial: stretchVariants.normal,
    enter: stretchVariants.normal,
  });


  const startAnimation = () => {
    motionInstance.apply(stretchVariants.animate);
  };

  const stopAnimation = () => {
    motionInstance.apply(stretchVariants.normal);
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

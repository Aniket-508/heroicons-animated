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
      <g ref="leftArrowRef">
        <path d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5" />
      </g>
      <g ref="rightArrowRef">
        <path d="M16.5 3L21 7.5m0 0L16.5 12M21 7.5H7.5" />
      </g>
    </svg>
  </div>
</template>

<script lang="ts">
  export default {
    name: "ArrowsRightLeftIcon",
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

  const leftArrowVariants = {
    normal: { translateX: 0 },
    animate: {
      translateX: [0, -2, 0],
      transition: {
        duration: 0.5,
        times: [0, 0.4, 1],
      },
    },
  };

  const rightArrowVariants = {
    normal: { translateX: 0 },
    animate: {
      translateX: [0, 2, 0],
      transition: {
        duration: 0.5,
        times: [0, 0.4, 1],
      },
    },
  };

  const leftArrowRef = ref<SVGGElement>();
  const rightArrowRef = ref<SVGGElement>();

  const leftArrowMotion = useMotion(leftArrowRef, {
    initial: leftArrowVariants.normal,
    enter: leftArrowVariants.normal,
  });

  const rightArrowMotion = useMotion(rightArrowRef, {
    initial: rightArrowVariants.normal,
    enter: rightArrowVariants.normal,
  });


  const startAnimation = () => {
    leftArrowMotion.apply(leftArrowVariants.animate);
    rightArrowMotion.apply(rightArrowVariants.animate);
  };

  const stopAnimation = () => {
    leftArrowMotion.apply(leftArrowVariants.normal);
    rightArrowMotion.apply(rightArrowVariants.normal);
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

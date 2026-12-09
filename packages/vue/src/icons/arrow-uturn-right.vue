<template>
  <div
    :class="className"
    @mouseenter="handleMouseEnter"
    @mouseleave="handleMouseLeave"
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
      <path d="M21 9H9a6 6 0 0 0 0 12h3" />
      <g ref="arrowGroupRef">
        <path d="m15 15 6-6m0 0-6-6m6 6" />
      </g>
    </svg>
  </div>
</template>

<script lang="ts">
  export default {
    name: "ArrowUturnRightIcon",
  };
</script>

<script setup lang="ts">
  import { useMotion } from "../motion";
  import { ref } from "vue";

  export interface Props {
    size?: number;
    class?: string;
    color?: string;
    strokeWidth?: number | string;
  }

  const {
    size = 28,
    class: className,
    color = "currentColor",
    strokeWidth = 1.5,
  } = defineProps<Props>();

  const stretchVariants = {
    normal: { scaleX: 1, x: 0 },
    animate: {
      scaleX: [1, 1.15, 1],
      x: [0, 1.5, 0],
      transition: {
        duration: 0.45,
        ease: "easeInOut",
      },
    },
  };

  const arrowGroupRef = ref<SVGGElement>();
  const motionInstance = useMotion(arrowGroupRef, {
    initial: stretchVariants.normal,
    enter: stretchVariants.normal,
  });

  let isControlled = false;

  const startAnimation = () => {
    motionInstance.apply(stretchVariants.animate);
  };

  const stopAnimation = () => {
    motionInstance.apply(stretchVariants.normal);
  };

  const handleMouseEnter = () => {
    if (!isControlled) {
      startAnimation();
    }
  };

  const handleMouseLeave = () => {
    if (!isControlled) {
      stopAnimation();
    }
  };

  const setControlled = (value: boolean) => {
    isControlled = value;
  };

  defineExpose({
    startAnimation,
    stopAnimation,
    setControlled,
  });
</script>

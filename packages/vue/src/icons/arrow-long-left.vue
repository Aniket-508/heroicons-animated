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
      <path ref="headRef" d="M6.75 15.75 3 12m0 0 3.75-3.75" />
      <path ref="lineRef" d="M3 12h18" />
    </svg>
  </div>
</template>

<script lang="ts">
  export default {
    name: "ArrowLongLeftIcon",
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

  const headVariants = {
    normal: {
      translateX: 0,
    },
    animate: {
      translateX: [0, 3, 0],
      transition: {
        duration: 0.4,
      },
    },
  };

  const lineVariants = {
    normal: {
      d: "M3 12h18",
    },
    animate: {
      d: ["M3 12h18", "M6 12h15", "M3 12h18"],
      transition: {
        duration: 0.4,
      },
    },
  };

  const headRef = ref<SVGPathElement>();
  const lineRef = ref<SVGPathElement>();
  const headMotion = useMotion(headRef, {
    initial: headVariants.normal,
    enter: headVariants.normal,
  });
  const lineMotion = useMotion(lineRef, {
    initial: lineVariants.normal,
    enter: lineVariants.normal,
  });

  let isControlled = false;

  const startAnimation = () => {
    headMotion.apply(headVariants.animate);
    lineMotion.apply(lineVariants.animate);
  };

  const stopAnimation = () => {
    headMotion.apply(headVariants.normal);
    lineMotion.apply(lineVariants.normal);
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

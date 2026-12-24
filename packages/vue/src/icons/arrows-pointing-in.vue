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
      <g ref="topLeftRef">
        <path d="M9 9V4.5M9 9H4.5M9 9 3.75 3.75" />
      </g>
      <g ref="bottomLeftRef">
        <path d="M9 15v4.5M9 15H4.5M9 15l-5.25 5.25" />
      </g>
      <g ref="topRightRef">
        <path d="M15 9h4.5M15 9V4.5M15 9l5.25-5.25" />
      </g>
      <g ref="bottomRightRef">
        <path d="M15 15h4.5M15 15v4.5m0-4.5 5.25 5.25" />
      </g>
    </svg>
  </div>
</template>

<script lang="ts">
  export default {
    name: "ArrowsPointingInIcon",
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

  const topLeftVariants = {
    normal: { translateX: 0, translateY: 0 },
    animate: {
      translateX: [0, 2, 0],
      translateY: [0, 2, 0],
      transition: {
        duration: 0.5,
        times: [0, 0.4, 1],
      },
    },
  };

  const bottomLeftVariants = {
    normal: { translateX: 0, translateY: 0 },
    animate: {
      translateX: [0, 2, 0],
      translateY: [0, -2, 0],
      transition: {
        duration: 0.5,
        times: [0, 0.4, 1],
      },
    },
  };

  const topRightVariants = {
    normal: { translateX: 0, translateY: 0 },
    animate: {
      translateX: [0, -2, 0],
      translateY: [0, 2, 0],
      transition: {
        duration: 0.5,
        times: [0, 0.4, 1],
      },
    },
  };

  const bottomRightVariants = {
    normal: { translateX: 0, translateY: 0 },
    animate: {
      translateX: [0, -2, 0],
      translateY: [0, -2, 0],
      transition: {
        duration: 0.5,
        times: [0, 0.4, 1],
      },
    },
  };

  const topLeftRef = ref<SVGGElement>();
  const bottomLeftRef = ref<SVGGElement>();
  const topRightRef = ref<SVGGElement>();
  const bottomRightRef = ref<SVGGElement>();

  const topLeftMotion = useMotion(topLeftRef, {
    initial: topLeftVariants.normal,
    enter: topLeftVariants.normal,
  });

  const bottomLeftMotion = useMotion(bottomLeftRef, {
    initial: bottomLeftVariants.normal,
    enter: bottomLeftVariants.normal,
  });

  const topRightMotion = useMotion(topRightRef, {
    initial: topRightVariants.normal,
    enter: topRightVariants.normal,
  });

  const bottomRightMotion = useMotion(bottomRightRef, {
    initial: bottomRightVariants.normal,
    enter: bottomRightVariants.normal,
  });


  const startAnimation = () => {
    topLeftMotion.apply(topLeftVariants.animate);
    bottomLeftMotion.apply(bottomLeftVariants.animate);
    topRightMotion.apply(topRightVariants.animate);
    bottomRightMotion.apply(bottomRightVariants.animate);
  };

  const stopAnimation = () => {
    topLeftMotion.apply(topLeftVariants.normal);
    bottomLeftMotion.apply(bottomLeftVariants.normal);
    topRightMotion.apply(topRightVariants.normal);
    bottomRightMotion.apply(bottomRightVariants.normal);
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

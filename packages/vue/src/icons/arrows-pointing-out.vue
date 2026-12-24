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
        <path d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9" />
      </g>
      <g ref="bottomLeftRef">
        <path d="M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15" />
      </g>
      <g ref="topRightRef">
        <path d="M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9" />
      </g>
      <g ref="bottomRightRef">
        <path d="M20.25 20.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
      </g>
    </svg>
  </div>
</template>

<script lang="ts">
  export default {
    name: "ArrowsPointingOutIcon",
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
      translateX: [0, -2, 0],
      translateY: [0, -2, 0],
      transition: {
        duration: 0.5,
        times: [0, 0.4, 1],
      },
    },
  };

  const bottomLeftVariants = {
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

  const topRightVariants = {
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

  const bottomRightVariants = {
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

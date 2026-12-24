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
        ref="clipRef"
        d="M15.6657 3.88789C15.3991 2.94272 14.5305 2.25 13.5 2.25H10.5C9.46954 2.25 8.60087 2.94272 8.33426 3.88789M15.6657 3.88789C15.7206 4.0825 15.75 4.28782 15.75 4.5V4.5C15.75 4.91421 15.4142 5.25 15 5.25H9C8.58579 5.25 8.25 4.91421 8.25 4.5V4.5C8.25 4.28782 8.27937 4.0825 8.33426 3.88789"
        style="transform-origin: 50% 0%"
      />
      <path
        ref="boardRef"
        d="M15.6657 3.88789C16.3119 3.93668 16.9545 3.99828 17.5933 4.07241C18.6939 4.20014 19.5 5.149 19.5 6.25699V19.5C19.5 20.7426 18.4926 21.75 17.25 21.75H6.75C5.50736 21.75 4.5 20.7426 4.5 19.5V6.25699C4.5 5.149 5.30608 4.20014 6.40668 4.07241C7.04547 3.99828 7.68808 3.93668 8.33426 3.88789"
      />
    </svg>
  </div>
</template>

<script lang="ts">
  export default {
    name: "ClipboardIcon",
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

  const clipVariants = {
    normal: { scaleY: 1, translateY: 0 },
    animate: {
      scaleY: [1, 0.8, 1],
      translateY: [0, 0.5, 0],
      transition: { duration: 0.3, ease: "easeInOut" },
    },
  };

  const boardVariants = {
    normal: { translateY: 0 },
    animate: {
      translateY: [0, -0.5, 0],
      transition: { duration: 0.3, ease: "easeInOut" },
    },
  };

  const clipRef = ref<SVGPathElement | null>();
  const boardRef = ref<SVGPathElement | null>();
  const motionClip = useMotion(clipRef, {
    initial: clipVariants.normal,
    enter: clipVariants.normal,
  });
  const motionBoard = useMotion(boardRef, {
    initial: boardVariants.normal,
    enter: boardVariants.normal,
  });


  const startAnimation = () => {
    motionClip.apply(clipVariants.animate);
    motionBoard.apply(boardVariants.animate);
  };

  const stopAnimation = () => {
    motionClip.apply(clipVariants.normal);
    motionBoard.apply(boardVariants.normal);
  };

  const { setControlled } = useIconTrigger(rootRef, () => trigger, {
    start: startAnimation,
    stop: stopAnimation,
  });

  defineExpose({ startAnimation, stopAnimation, setControlled });
</script>

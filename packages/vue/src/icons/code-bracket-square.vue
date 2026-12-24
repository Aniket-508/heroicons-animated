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
        d="M6 20.25h12A2.25 2.25 0 0 0 20.25 18V6A2.25 2.25 0 0 0 18 3.75H6A2.25 2.25 0 0 0 3.75 6v12A2.25 2.25 0 0 0 6 20.25Z"
      />
      <path ref="leftBracketRef" d="M9.75 9.75L7.5 12l2.25 2.25" />
      <path ref="rightBracketRef" d="M14.25 9.75 16.5 12l-2.25 2.25" />
    </svg>
  </div>
</template>

<script lang="ts">
  export default {
    name: "CodeBracketSquareIcon",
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

  const createCodeVariants = (direction: number) => ({
    normal: {
      x: 0,
      rotate: 0,
      opacity: 1,
    },
    animate: {
      x: [0, direction * 1.5, 0],
      rotate: [0, direction * -6, 0],
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeInOut",
      },
    },
  });

  const leftBracketVariants = createCodeVariants(-1);
  const rightBracketVariants = createCodeVariants(1);

  const leftBracketRef = ref<SVGPathElement | null>(null);
  const rightBracketRef = ref<SVGPathElement | null>(null);

  const leftBracketMotion = useMotion(leftBracketRef, {
    initial: leftBracketVariants.normal,
    enter: leftBracketVariants.normal,
  });
  const rightBracketMotion = useMotion(rightBracketRef, {
    initial: rightBracketVariants.normal,
    enter: rightBracketVariants.normal,
  });


  const startAnimation = () => {
    leftBracketMotion.apply(leftBracketVariants.animate);
    rightBracketMotion.apply(rightBracketVariants.animate);
  };

  const stopAnimation = () => {
    leftBracketMotion.apply(leftBracketVariants.normal);
    rightBracketMotion.apply(rightBracketVariants.normal);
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

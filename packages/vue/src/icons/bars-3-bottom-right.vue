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
      <path ref="topBarRef" d="M3.75 6.75h16.5" />
      <path ref="middleBarRef" d="M3.75 12h16.5" />
      <path ref="bottomBarRef" d="M12 17.25h8.25" />
    </svg>
  </div>
</template>

<script lang="ts">
  export default {
    name: "Bars3BottomRightIcon",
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

  const createSlideVariants = (delay: number) => ({
    normal: {
      translateX: 0,
      transition: {
        duration: 0.3,
        ease: "easeOut",
      },
    },
    animate: {
      translateX: [0, 3, 0],
      transition: {
        duration: 0.4,
        ease: "easeInOut",
        delay,
      },
    },
  });

  const bottomBarVariants = {
    normal: {
      translateX: 0,
      pathLength: 1,
      pathOffset: 0,
      transition: {
        duration: 0.3,
        ease: "easeOut",
      },
    },
    animate: {
      translateX: [0, 2, 0],
      pathLength: [1, 0.5, 1],
      pathOffset: [0, 0.5, 0],
      transition: {
        duration: 0.5,
        ease: "easeInOut",
        delay: 0.15,
      },
    },
  };

  const topBarRef = ref<SVGPathElement>();
  const middleBarRef = ref<SVGPathElement>();
  const bottomBarRef = ref<SVGPathElement>();

  const topBarVariants = createSlideVariants(0);
  const middleBarVariants = createSlideVariants(0.05);

  const topBarMotion = useMotion(topBarRef, {
    initial: topBarVariants.normal,
    enter: topBarVariants.normal,
  });

  const middleBarMotion = useMotion(middleBarRef, {
    initial: middleBarVariants.normal,
    enter: middleBarVariants.normal,
  });

  const bottomBarMotion = useMotion(bottomBarRef, {
    initial: bottomBarVariants.normal,
    enter: bottomBarVariants.normal,
  });


  const startAnimation = () => {
    topBarMotion.apply(topBarVariants.animate);
    middleBarMotion.apply(middleBarVariants.animate);
    bottomBarMotion.apply(bottomBarVariants.animate);
  };

  const stopAnimation = () => {
    topBarMotion.apply(topBarVariants.normal);
    middleBarMotion.apply(middleBarVariants.normal);
    bottomBarMotion.apply(bottomBarVariants.normal);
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

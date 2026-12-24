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
      <path ref="headRef" d="m19.5 4.5-15 15m0 0h11.25m-11.25 0V8.25" />
    </svg>
  </div>
</template>

<script lang="ts">
  export default {
    name: "ArrowDownLeftIcon",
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

  const headVariants = {
    normal: {
      translateX: 0,
      translateY: 0,
    },
    animate: {
      translateX: [0, 3, 0],
      translateY: [0, -3, 0],
      transition: {
        duration: 0.5,
        ease: "easeInOut",
      },
    },
  };

  const headRef = ref<SVGPathElement>();
  const headMotion = useMotion(headRef, {
    initial: headVariants.normal,
    enter: headVariants.normal,
  });


  const startAnimation = () => {
    headMotion.apply(headVariants.animate);
  };

  const stopAnimation = () => {
    headMotion.apply(headVariants.normal);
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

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
      <g ref="upArrowRef">
        <path d="M3 7.5 7.5 3m0 0L12 7.5M7.5 3v13.5" />
      </g>
      <g ref="downArrowRef">
        <path d="M21 16.5L16.5 21m0 0L12 16.5m4.5 4.5V7.5" />
      </g>
    </svg>
  </div>
</template>

<script lang="ts">
  export default {
    name: "ArrowsUpDownIcon",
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

  const upArrowVariants = {
    normal: { translateY: 0 },
    animate: {
      translateY: [0, -2, 0],
      transition: {
        duration: 0.5,
        times: [0, 0.4, 1],
      },
    },
  };

  const downArrowVariants = {
    normal: { translateY: 0 },
    animate: {
      translateY: [0, 2, 0],
      transition: {
        duration: 0.5,
        times: [0, 0.4, 1],
      },
    },
  };

  const upArrowRef = ref<SVGGElement>();
  const downArrowRef = ref<SVGGElement>();

  const upArrowMotion = useMotion(upArrowRef, {
    initial: upArrowVariants.normal,
    enter: upArrowVariants.normal,
  });

  const downArrowMotion = useMotion(downArrowRef, {
    initial: downArrowVariants.normal,
    enter: downArrowVariants.normal,
  });


  const startAnimation = () => {
    upArrowMotion.apply(upArrowVariants.animate);
    downArrowMotion.apply(downArrowVariants.animate);
  };

  const stopAnimation = () => {
    upArrowMotion.apply(upArrowVariants.normal);
    downArrowMotion.apply(downArrowVariants.normal);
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

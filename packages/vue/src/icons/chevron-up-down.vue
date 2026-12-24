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
      <path ref="upRef" d="M8.25 9 12 5.25 15.75 9" />
      <path ref="downRef" d="M8.25 15 12 18.75 15.75 15" />
    </svg>
  </div>
</template>

<script lang="ts">
  export default {
    name: "ChevronUpDownIcon",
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

  const upVariants = {
    normal: { translateY: 0 },
    animate: {
      translateY: [0, -2, 0],
      transition: { duration: 0.5, times: [0, 0.4, 1] },
    },
  };

  const downVariants = {
    normal: { translateY: 0 },
    animate: {
      translateY: [0, 2, 0],
      transition: { duration: 0.5, times: [0, 0.4, 1] },
    },
  };

  const upRef = ref<SVGPathElement | null>();
  const downRef = ref<SVGPathElement | null>();
  const motionUp = useMotion(upRef, {
    initial: upVariants.normal,
    enter: upVariants.normal,
  });
  const motionDown = useMotion(downRef, {
    initial: downVariants.normal,
    enter: downVariants.normal,
  });


  const startAnimation = () => {
    motionUp.apply(upVariants.animate);
    motionDown.apply(downVariants.animate);
  };

  const stopAnimation = () => {
    motionUp.apply(upVariants.normal);
    motionDown.apply(downVariants.normal);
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

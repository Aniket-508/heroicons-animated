<template>
  <div
    ref="rootRef"
    :class="className"
    v-bind="$attrs"
  >
    <svg
      ref="svgRef"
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
        d="M15.75 10.5L20.4697 5.78033C20.9421 5.30786 21.75 5.64248 21.75 6.31066V17.6893C21.75 18.3575 20.9421 18.6921 20.4697 18.2197L15.75 13.5M4.5 18.75H13.5C14.7426 18.75 15.75 17.7426 15.75 16.5V7.5C15.75 6.25736 14.7426 5.25 13.5 5.25H4.5C3.25736 5.25 2.25 6.25736 2.25 7.5V16.5C2.25 17.7426 3.25736 18.75 4.5 18.75Z"
      />
      <circle ref="dotRef" cx="5" cy="7.5" fill="red" r="1" stroke="none" />
    </svg>
  </div>
</template>

<script lang="ts">
  export default {
    name: "VideoCameraIcon",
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

  const cameraVariants = {
    normal: {
      scale: 1,
    },
    animate: {
      scale: [1, 1.05, 1],
      transition: { duration: 0.4, ease: "easeInOut" },
    },
  };
  const recordVariants = {
    normal: {
      opacity: 0,
    },
    animate: {
      opacity: [0, 1, 0, 1, 0],
      transition: { duration: 0.8, ease: "easeInOut" },
    },
  };

  const svgRef = ref<SVGSVGElement | null>(null);
  const dotRef = ref<SVGCircleElement | null>(null);
  const motionSvg = useMotion(svgRef, {
    initial: cameraVariants.normal,
    enter: cameraVariants.normal,
  });
  const motionDot = useMotion(dotRef, {
    initial: recordVariants.normal,
    enter: recordVariants.normal,
  });


  const startAnimation = () => {
    motionSvg.apply(cameraVariants.animate);
    motionDot.apply(recordVariants.animate);
  };

  const stopAnimation = () => {
    motionSvg.apply(cameraVariants.normal);
    motionDot.apply(recordVariants.normal);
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

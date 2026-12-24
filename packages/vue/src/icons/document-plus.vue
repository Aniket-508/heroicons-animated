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
        d="M19.5 14.25V11.625C19.5 9.76104 17.989 8.25 16.125 8.25H14.625C14.0037 8.25 13.5 7.74632 13.5 7.125V5.625C13.5 3.76104 11.989 2.25 10.125 2.25H8.25M10.5 2.25H5.625C5.00368 2.25 4.5 2.75368 4.5 3.375V20.625C4.5 21.2463 5.00368 21.75 5.625 21.75H18.375C18.9963 21.75 19.5 21.2463 19.5 20.625V11.25C19.5 6.27944 15.4706 2.25 10.5 2.25Z"
      />
      <path ref="verticalRef" d="M12 11.25v6" />
      <path ref="horizontalRef" d="M9 14.25H15" />
    </svg>
  </div>
</template>

<script lang="ts">
  export default {
    name: "DocumentPlusIcon",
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

  // Match React: vertical line pathLength/opacity [0,1] delay 0.3s duration 0.2s; horizontal delay 0.6s duration 0.2s
  const verticalVariants = {
    normal: { opacity: 1, pathLength: 1 },
    animate: {
      opacity: [0, 1],
      pathLength: [0, 1],
      transition: {
        delay: 0.3,
        duration: 0.2,
        opacity: { duration: 0.1, delay: 0.3 },
      },
    },
  };
  const horizontalVariants = {
    normal: { opacity: 1, pathLength: 1 },
    animate: {
      opacity: [0, 1],
      pathLength: [0, 1],
      transition: {
        delay: 0.6,
        duration: 0.2,
        opacity: { duration: 0.1, delay: 0.6 },
      },
    },
  };

  const verticalRef = ref<SVGPathElement | null>(null);
  const horizontalRef = ref<SVGPathElement | null>(null);
  const verticalMotion = useMotion(verticalRef, {
    initial: verticalVariants.normal,
    enter: verticalVariants.normal,
  });
  const horizontalMotion = useMotion(horizontalRef, {
    initial: horizontalVariants.normal,
    enter: horizontalVariants.normal,
  });


  const startAnimation = () => {
    verticalMotion.apply(verticalVariants.animate);
    horizontalMotion.apply(horizontalVariants.animate);
  };

  const stopAnimation = () => {
    verticalMotion.apply(verticalVariants.normal);
    horizontalMotion.apply(horizontalVariants.normal);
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

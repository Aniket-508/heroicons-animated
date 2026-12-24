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
        ref="pathRef"
        d="M16.5 3.75V16.5L12 14.25 7.5 16.5V3.75m9 0H18A2.25 2.25 0 0 1 20.25 6v12A2.25 2.25 0 0 1 18 20.25H6A2.25 2.25 0 0 1 3.75 18V6A2.25 2.25 0 0 1 6 3.75h1.5m9 0h-9"
      />
    </svg>
  </div>
</template>

<script lang="ts">
  export default {
    name: "BookmarkSquareIcon",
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

  const bookmarkVariants = {
    normal: {
      scaleY: 1,
      scaleX: 1,
    },
    animate: {
      scaleY: [1, 1.3, 0.9, 1.05, 1],
      scaleX: [1, 0.9, 1.1, 0.95, 1],
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const pathRef = ref<SVGPathElement>();
  const pathMotion = useMotion(pathRef, {
    initial: bookmarkVariants.normal,
    enter: bookmarkVariants.normal,
  });


  const startAnimation = () => {
    pathMotion.apply(bookmarkVariants.animate);
  };

  const stopAnimation = () => {
    pathMotion.apply(bookmarkVariants.normal);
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

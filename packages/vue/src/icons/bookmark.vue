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
        d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z"
      />
    </svg>
  </div>
</template>

<script lang="ts">
  export default {
    name: "BookmarkIcon",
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

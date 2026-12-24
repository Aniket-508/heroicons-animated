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
      <path ref="path1Ref" d="M6 6l12 12" />
      <path ref="path2Ref" d="M18 6l-12 12" />
    </svg>
  </div>
</template>

<script lang="ts">
  export default {
    name: "XMarkIcon",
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

  const pathVariants = {
    normal: {
      opacity: 1,
      pathLength: 1,
    },
    animate: {
      opacity: [0, 1],
      pathLength: [0, 1],
    },
  };

  const path1Ref = ref<SVGPathElement | null>(null);
  const path2Ref = ref<SVGPathElement | null>(null);
  const motion1 = useMotion(path1Ref, {
    initial: pathVariants.normal,
    enter: pathVariants.normal,
  });
  const motion2 = useMotion(path2Ref, {
    initial: pathVariants.normal,
    enter: pathVariants.normal,
  });


  const path2Animate = {
    opacity: [0, 1],
    pathLength: [0, 1],
    transition: { delay: 0.2 },
  };

  const startAnimation = () => {
    motion1.apply(pathVariants.animate);
    motion2.apply(path2Animate);
  };

  const stopAnimation = () => {
    motion1.apply(pathVariants.normal);
    motion2.apply(pathVariants.normal);
  };

  const { setControlled } = useIconTrigger(rootRef, () => trigger, {
    start: startAnimation,
    stop: stopAnimation,
  });

  defineExpose({ startAnimation, stopAnimation, setControlled });
</script>

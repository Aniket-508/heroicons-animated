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
      <path ref="path1Ref" d="m4.5 18.75 7.5-7.5 7.5 7.5" />
      <path ref="path2Ref" d="m4.5 12.75 7.5-7.5 7.5 7.5" />
    </svg>
  </div>
</template>

<script lang="ts">
  export default {
    name: "ChevronDoubleUpIcon",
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

  const variants = {
    normal: { translateY: 0 },
    animate: {
      translateY: [0, -2, 0],
      transition: { duration: 0.5, times: [0, 0.4, 1] },
    },
  };

  const path1Ref = ref<SVGPathElement | null>();
  const path2Ref = ref<SVGPathElement | null>();
  const motion1 = useMotion(path1Ref, {
    initial: variants.normal,
    enter: variants.normal,
  });
  const motion2 = useMotion(path2Ref, {
    initial: variants.normal,
    enter: variants.normal,
  });


  const startAnimation = () => {
    motion1.apply(variants.animate);
    motion2.apply(variants.animate);
  };

  const stopAnimation = () => {
    motion1.apply(variants.normal);
    motion2.apply(variants.normal);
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

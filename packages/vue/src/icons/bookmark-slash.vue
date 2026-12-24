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
        d="m3 3 1.664 1.664M21 21l-1.5-1.5m-5.485-1.242L12 17.25 4.5 21V8.742m.164-4.078a2.15 2.15 0 0 1 1.743-1.342 48.507 48.507 0 0 1 11.186 0c1.1.128 1.907 1.077 1.907 2.185V19.5M4.664 4.664 19.5 19.5"
      />
    </svg>
  </div>
</template>

<script lang="ts">
  export default {
    name: "BookmarkSlashIcon",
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
    normal: {
      x: 0,
    },
    animate: {
      x: [0, "-7%", "7%", "-7%", "7%", 0],
      transition: {
        duration: 0.6,
        ease: "easeInOut",
      },
    },
  };

  const svgRef = ref<SVGSVGElement>();
  const svgMotion = useMotion(svgRef, {
    initial: variants.normal,
    enter: variants.normal,
  });


  const startAnimation = () => {
    svgMotion.apply(variants.animate);
  };

  const stopAnimation = () => {
    svgMotion.apply(variants.normal);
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

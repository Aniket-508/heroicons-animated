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
        ref="bar1Ref"
        d="M3.75 6.75h16.5"
        style="transform-origin: center"
      />
      <path ref="bar2Ref" d="M3.75 12h16.5" style="transform-origin: center" />
      <path
        ref="bar3Ref"
        d="M3.75 17.25h16.5"
        style="transform-origin: center"
      />
    </svg>
  </div>
</template>

<script lang="ts">
  export default {
    name: "Bars3Icon",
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

  const createBarVariants = (delay: number) => ({
    normal: {
      scaleX: 1,
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    },
    animate: {
      scaleX: [1, 0.6, 1],
      transition: {
        duration: 0.3,
        ease: "easeInOut",
        delay,
      },
    },
  });

  const bar1Variants = createBarVariants(0);
  const bar2Variants = createBarVariants(0.1);
  const bar3Variants = createBarVariants(0.2);

  const bar1Ref = ref<SVGPathElement>();
  const bar2Ref = ref<SVGPathElement>();
  const bar3Ref = ref<SVGPathElement>();

  const bar1Motion = useMotion(bar1Ref, {
    initial: bar1Variants.normal,
    enter: bar1Variants.normal,
  });

  const bar2Motion = useMotion(bar2Ref, {
    initial: bar2Variants.normal,
    enter: bar2Variants.normal,
  });

  const bar3Motion = useMotion(bar3Ref, {
    initial: bar3Variants.normal,
    enter: bar3Variants.normal,
  });


  const startAnimation = () => {
    bar1Motion.apply(bar1Variants.animate);
    bar2Motion.apply(bar2Variants.animate);
    bar3Motion.apply(bar3Variants.animate);
  };

  const stopAnimation = () => {
    bar1Motion.apply(bar1Variants.normal);
    bar2Motion.apply(bar2Variants.normal);
    bar3Motion.apply(bar3Variants.normal);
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

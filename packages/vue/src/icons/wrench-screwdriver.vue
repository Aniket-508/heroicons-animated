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
        d="M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 1 1-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 0 0 4.486-6.336l-3.276 3.277a3.004 3.004 0 0 1-2.25-2.25l3.276-3.276a4.5 4.5 0 0 0-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437 1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008Z"
      />
    </svg>
  </div>
</template>

<script lang="ts">
  export default {
    name: "WrenchScrewdriverIcon",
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
    normal: { rotate: 0, transition: { duration: 0.25, ease: "easeOut" } },
    animate: {
      rotate: [0, 12, -14, 4, 0],
      transition: {
        duration: 1.05,
        times: [0, 0.42, 0.68, 0.88, 1],
        ease: ["easeInOut", "easeInOut", "easeOut", "easeOut"],
      },
    },
  };

  const pathRef = ref<SVGPathElement | null>(null);
  const motionInstance = useMotion(pathRef, {
    initial: variants.normal,
    enter: variants.normal,
  });


  const startAnimation = () => motionInstance.apply(variants.animate);
  const stopAnimation = () => motionInstance.apply(variants.normal);

  const { setControlled } = useIconTrigger(rootRef, () => trigger, {
    start: startAnimation,
    stop: stopAnimation,
  });

  defineExpose({ startAnimation, stopAnimation, setControlled });
</script>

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
      <path ref="headRef" d="M15.75 17.25 12 21m0 0-3.75-3.75" />
      <path ref="lineRef" d="M12 21V3" />
    </svg>
  </div>
</template>

<script lang="ts">
  export default {
    name: "ArrowLongDownIcon",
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

  const headVariants = {
    normal: {
      translateY: 0,
    },
    animate: {
      translateY: [0, -3, 0],
      transition: {
        duration: 0.4,
      },
    },
  };

  const lineVariants = {
    normal: {
      d: "M12 21V3",
    },
    animate: {
      d: ["M12 21V3", "M12 18V3", "M12 21V3"],
      transition: {
        duration: 0.4,
      },
    },
  };

  const headRef = ref<SVGPathElement>();
  const lineRef = ref<SVGPathElement>();
  const headMotion = useMotion(headRef, {
    initial: headVariants.normal,
    enter: headVariants.normal,
  });
  const lineMotion = useMotion(lineRef, {
    initial: lineVariants.normal,
    enter: lineVariants.normal,
  });


  const startAnimation = () => {
    headMotion.apply(headVariants.animate);
    lineMotion.apply(lineVariants.animate);
  };

  const stopAnimation = () => {
    headMotion.apply(headVariants.normal);
    lineMotion.apply(lineVariants.normal);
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

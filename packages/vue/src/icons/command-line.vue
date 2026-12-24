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
      <g v-if="state !== 'idle'" v-html="states[state]" />
      <template v-else>
        <path
          d="M5.25 20.25H18.75C19.9926 20.25 21 19.2426 21 18V6C21 4.75736 19.9926 3.75 18.75 3.75H5.25C4.00736 3.75 3 4.75736 3 6V18C3 19.2426 4.00736 20.25 5.25 20.25Z"
        />
        <path d="M6.75 7.5L9.75 9.75L6.75 12" />
        <path ref="lineRef" d="M11.25 12H14.25" />
      </template>
    </svg>
  </div>
</template>

<script lang="ts">
  export default {
    name: "CommandLineIcon",
  };
</script>

<script setup lang="ts">
  import { useMotion } from "../motion";
  import { ref, watch } from "vue";
  import { useIconTrigger } from "../use-icon-trigger";
  import type { IconTrigger } from "../icon-trigger";
  import type { IconState } from "../icon-state";
  import { states } from "../states/command-line";

  export interface Props {
    size?: number;
    class?: string;
    color?: string;
    strokeWidth?: number | string;
    /** What plays the icon by itself. */
    trigger?: IconTrigger;
    /** What the icon shows; while it isn't idle, nothing else plays the icon. */
    state?: IconState;
  }

  const {
    size = 28,
    class: className,
    color = "currentColor",
    strokeWidth = 1.5,
    trigger = "hover",
    state = "idle",
  } = defineProps<Props>();

  const rootRef = ref<HTMLDivElement | null>(null);

  // Match React TEXT_VARIANTS: cursor blink on the line path
  const textVariants = {
    normal: {
      opacity: 1,
    },
    animate: {
      opacity: [1, 0, 1],
      transition: {
        duration: 0.8,
        ease: "linear",
        repeat: Number.POSITIVE_INFINITY,
      },
    },
  };

  const lineRef = ref<SVGPathElement | null>();
  const motionInstance = useMotion(lineRef, {
    initial: textVariants.normal,
    enter: textVariants.normal,
  });


  const startAnimation = () => {
    if (state === "idle") motionInstance.apply(textVariants.animate);
  };
  const stopAnimation = () => motionInstance.apply(textVariants.normal);

  const { setControlled } = useIconTrigger(rootRef, () => trigger, {
    start: startAnimation,
    stop: stopAnimation,
  });

  watch(
    () => state,
    (shown) => {
      if (shown !== "idle") stopAnimation();
    }
  );

  defineExpose({
    startAnimation,
    stopAnimation,
    setControlled,
  });
</script>

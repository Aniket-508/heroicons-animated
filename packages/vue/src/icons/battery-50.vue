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
      <defs>
        <clipPath :id="clipId">
          <rect ref="clipRectRef" height="4.5" x="4.5" y="10.5" />
        </clipPath>
      </defs>
      <path
        d="M21 10.5h.375c.621 0 1.125.504 1.125 1.125v2.25c0 .621-.504 1.125-1.125 1.125H21"
      />
      <path
        d="M3.75 18h15A2.25 2.25 0 0 0 21 15.75v-6a2.25 2.25 0 0 0-2.25-2.25h-15A2.25 2.25 0 0 0 1.5 9.75v6A2.25 2.25 0 0 0 3.75 18Z"
      />
      <path d="M4.5 10.5h6.75V15H4.5v-4.5Z" />
      <path
        :clip-path="`url(#${clipId})`"
        d="M4.5 10.5h6.75V15H4.5v-4.5Z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  </div>
</template>

<script lang="ts">
  export default {
    name: "Battery50Icon",
  };
</script>

<script setup lang="ts">
  import { useMotion } from "../motion";
  import { ref, useId } from "vue";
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

  const clipId = useId();

  const clipVariants = {
    normal: {
      width: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut",
      },
    },
    animate: {
      width: 6.75,
      transition: {
        duration: 0.4,
        ease: "easeOut",
      },
    },
  };

  const clipRectRef = ref<SVGRectElement>();
  const clipMotion = useMotion(clipRectRef, {
    initial: clipVariants.normal,
    enter: clipVariants.normal,
  });


  const startAnimation = () => {
    clipMotion.apply(clipVariants.animate);
  };

  const stopAnimation = () => {
    clipMotion.apply(clipVariants.normal);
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

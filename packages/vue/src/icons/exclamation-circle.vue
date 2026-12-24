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
      <path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
      <g ref="groupRef" style="transform-origin: 50% 50%">
        <path d="M12 9v3.75" />
        <path d="M12 15.75h.008v.008H12v-.008Z" />
      </g>
    </svg>
  </div>
</template>

<script lang="ts">
  export default {
    name: "ExclamationCircleIcon",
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

  // Match React: motion.g opacity [1, 0.4, 1], scale [1, 1.1, 1], 0.8s easeInOut, repeat infinite
  const variants = {
    normal: { opacity: 1, scale: 1 },
    animate: {
      opacity: [1, 0.4, 1],
      scale: [1, 1.1, 1],
      transition: {
        duration: 0.8,
        ease: "easeInOut",
        repeat: Number.POSITIVE_INFINITY,
      },
    },
  };

  const groupRef = ref<SVGGElement | null>(null);
  const motionInstance = useMotion(groupRef, {
    initial: variants.normal,
    enter: variants.normal,
  });


  const startAnimation = () => {
    motionInstance.apply(variants.animate);
  };

  const stopAnimation = () => {
    motionInstance.apply(variants.normal);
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

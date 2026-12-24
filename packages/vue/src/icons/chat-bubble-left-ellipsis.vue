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
          ref="dot1Ref"
          d="M8.625 9.75a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0"
        />
        <path
          ref="dot2Ref"
          d="M12.75 9.75a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0"
        />
        <path
          ref="dot3Ref"
          d="M16.875 9.75a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0"
        />
        <path
          d="M2.25 12.76c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 0 1 .778-.332 48.294 48.294 0 0 0 5.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z"
        />
      </template>
    </svg>
  </div>
</template>

<script lang="ts">
  export default {
    name: "ChatBubbleLeftEllipsisIcon",
  };
</script>

<script setup lang="ts">
  import { useMotion } from "../motion";
  import { ref, watch } from "vue";
  import { useIconTrigger } from "../use-icon-trigger";
  import type { IconTrigger } from "../icon-trigger";
  import type { IconState } from "../icon-state";
  import { states } from "../states/chat-bubble-left-ellipsis";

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

  const dotVariants = (custom: number) => ({
    normal: {
      opacity: 1,
    },
    animate: {
      opacity: [1, 0, 0, 1, 1, 0, 0, 1],
      transition: {
        opacity: {
          times: [
            0,
            0.1,
            0.1 + custom * 0.1,
            0.1 + custom * 0.1 + 0.1,
            0.5,
            0.6,
            0.6 + custom * 0.1,
            0.6 + custom * 0.1 + 0.1,
          ],
          duration: 1.5,
        },
      },
    },
  });

  const dot1Variants = dotVariants(0);
  const dot2Variants = dotVariants(1);
  const dot3Variants = dotVariants(2);

  const dot1Ref = ref<SVGPathElement | null>();
  const dot2Ref = ref<SVGPathElement | null>();
  const dot3Ref = ref<SVGPathElement | null>();

  const dot1Motion = useMotion(dot1Ref, {
    initial: dot1Variants.normal,
    enter: dot1Variants.normal,
  });
  const dot2Motion = useMotion(dot2Ref, {
    initial: dot2Variants.normal,
    enter: dot2Variants.normal,
  });
  const dot3Motion = useMotion(dot3Ref, {
    initial: dot3Variants.normal,
    enter: dot3Variants.normal,
  });


  const startAnimation = () => {
    if (state !== "idle") return;
    dot1Motion.apply(dot1Variants.animate);
    dot2Motion.apply(dot2Variants.animate);
    dot3Motion.apply(dot3Variants.animate);
  };

  const stopAnimation = () => {
    dot1Motion.apply(dot1Variants.normal);
    dot2Motion.apply(dot2Variants.normal);
    dot3Motion.apply(dot3Variants.normal);
  };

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

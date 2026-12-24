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
          d="M2.25 8.25h19.5M2.25 9h19.5M4.5 19.5h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z"
        />
        <path ref="line1Ref" d="M5.25 14.25h6" />
        <path ref="line2Ref" d="M5.25 16.5h3" />
      </template>
    </svg>
  </div>
</template>

<script lang="ts">
  export default {
    name: "CreditCardIcon",
  };
</script>

<script setup lang="ts">
  import { useMotion } from "../motion";
  import { ref, watch } from "vue";
  import { useIconTrigger } from "../use-icon-trigger";
  import type { IconTrigger } from "../icon-trigger";
  import type { IconState } from "../icon-state";
  import { states } from "../states/credit-card";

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

  const visible = {
    pathLength: 1,
    opacity: 1,
    transition: { duration: 0.3 },
  };

  const hidden = (delay: number) => ({
    pathLength: 0,
    opacity: 0,
    transition: { delay, duration: 0.3 },
  });

  const toVisible = (delay: number) => ({
    pathLength: 1,
    opacity: 1,
    transition: { delay, duration: 0.3 },
  });

  const line1Ref = ref<SVGPathElement | null>(null);
  const line2Ref = ref<SVGPathElement | null>(null);

  const motion1 = useMotion(line1Ref, { initial: visible, enter: visible });
  const motion2 = useMotion(line2Ref, { initial: visible, enter: visible });

  let animationTimeout: number | undefined;

  const clearAnimationTimeout = () => {
    if (animationTimeout !== undefined) {
      clearTimeout(animationTimeout);
      animationTimeout = undefined;
    }
  };

  const startAnimation = () => {
    if (state !== "idle") return;
    clearAnimationTimeout();

    motion1.apply(hidden(0));
    motion2.apply(hidden(0.1));

    const hideDurationMs = 400;
    animationTimeout = window.setTimeout(() => {
      motion1.apply(toVisible(0));
      motion2.apply(toVisible(0.1));
      animationTimeout = undefined;
    }, hideDurationMs);
  };

  const stopAnimation = () => {
    clearAnimationTimeout();
    motion1.apply(visible);
    motion2.apply(visible);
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

  defineExpose({ startAnimation, stopAnimation, setControlled });
</script>

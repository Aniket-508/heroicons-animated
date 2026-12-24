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
        d="M7.21721 10.9071C7.39737 11.2307 7.5 11.6034 7.5 12C7.5 12.3966 7.39737 12.7693 7.21721 13.0929M7.21721 10.9071L16.7828 5.5929M7.21721 13.0929L16.7828 18.4071"
      />
      <circle ref="circleRef0" cx="5.25" cy="12" r="2.25" />
      <circle ref="circleRef1" cx="18.75" cy="4.5" r="2.25" />
      <circle ref="circleRef2" cx="18.75" cy="19.5" r="2.25" />
    </svg>
  </div>
</template>

<script lang="ts">
  export default {
    name: "ShareIcon",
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

  const lineVariants = {
    normal: {
      pathLength: 1,
      opacity: 1,
    },
    animate: {
      pathLength: [0, 1],
      opacity: [0, 1],
      transition: {
        duration: 0.4,
        ease: "easeOut",
      },
    },
  };

  const createNodeVariants = (delay: number) => ({
    normal: {
      scale: 1,
    },
    animate: {
      scale: [1, 1.3, 1],
      transition: {
        delay,
        duration: 0.3,
        ease: "easeOut",
      },
    },
  });

  const pathRef = ref<SVGPathElement | null>(null);
  const circleRef0 = ref<SVGCircleElement | null>(null);
  const circleRef1 = ref<SVGCircleElement | null>(null);
  const circleRef2 = ref<SVGCircleElement | null>(null);

  const pathMotion = useMotion(pathRef, {
    initial: lineVariants.normal,
    enter: lineVariants.normal,
  });
  const circle0Motion = useMotion(circleRef0, {
    initial: createNodeVariants(0).normal,
    enter: createNodeVariants(0).normal,
  });
  const circle1Motion = useMotion(circleRef1, {
    initial: createNodeVariants(0.15).normal,
    enter: createNodeVariants(0.15).normal,
  });
  const circle2Motion = useMotion(circleRef2, {
    initial: createNodeVariants(0.3).normal,
    enter: createNodeVariants(0.3).normal,
  });


  const startAnimation = () => {
    pathMotion.apply(lineVariants.animate);
    circle0Motion.apply(createNodeVariants(0).animate);
    circle1Motion.apply(createNodeVariants(0.15).animate);
    circle2Motion.apply(createNodeVariants(0.3).animate);
  };

  const stopAnimation = () => {
    pathMotion.apply(lineVariants.normal);
    circle0Motion.apply(createNodeVariants(0).normal);
    circle1Motion.apply(createNodeVariants(0.15).normal);
    circle2Motion.apply(createNodeVariants(0.3).normal);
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

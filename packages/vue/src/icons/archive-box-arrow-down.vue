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
        ref="path1Ref"
        d="M19.6246 18.1321C19.5546 19.3214 18.5698 20.25 17.3785 20.25H6.62154C5.43022 20.25 4.44538 19.3214 4.37542 18.1321"
      />
      <path ref="path2Ref" d="M20.25 7.5L19.6246 18.1321" />
      <path ref="path3Ref" d="M3.75 7.5L4.37542 18.1321" />
      <path ref="arrow1Ref" d="M12 10.5V17.25" />
      <path ref="arrow2Ref" d="M12 17.25L9 14.25" />
      <path ref="arrow3Ref" d="M12 17.25L15 14.25" />
      <path
        ref="lidRef"
        d="M3.375 7.5H20.625C21.2463 7.5 21.75 6.99632 21.75 6.375V4.875C21.75 4.25368 21.2463 3.75 20.625 3.75H3.375C2.75368 3.75 2.25 4.25368 2.25 4.875V6.375C2.25 6.99632 2.75368 7.5 3.375 7.5Z"
      />
    </svg>
  </div>
</template>

<script lang="ts">
  export default {
    name: "ArchiveBoxArrowDownIcon",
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

  const springTransition = {
    duration: 0.2,
    type: "spring" as const,
    stiffness: 200,
    damping: 25,
  };

  const lidVariants = {
    normal: {
      translateY: 0,
      transition: springTransition,
    },
    animate: {
      translateY: -1.5,
      transition: springTransition,
    },
  };

  const pathVariants = {
    normal: {
      translateY: 0,
      transition: springTransition,
    },
    animate: {
      translateY: 1,
      transition: springTransition,
    },
  };

  const arrowVariants = {
    normal: {
      translateY: 0,
      transition: springTransition,
    },
    animate: {
      translateY: 2,
      transition: springTransition,
    },
  };

  const path1Ref = ref<SVGPathElement | null>(null);
  const path2Ref = ref<SVGPathElement | null>(null);
  const path3Ref = ref<SVGPathElement | null>(null);
  const arrow1Ref = ref<SVGPathElement | null>(null);
  const arrow2Ref = ref<SVGPathElement | null>(null);
  const arrow3Ref = ref<SVGPathElement | null>(null);
  const lidRef = ref<SVGPathElement | null>(null);
  const pathRefs = [path1Ref, path2Ref, path3Ref] as const;
  const arrowRefs = [arrow1Ref, arrow2Ref, arrow3Ref] as const;
  const pathMotions = pathRefs.map((pathRef) =>
    useMotion(pathRef, {
      initial: pathVariants.normal,
      enter: pathVariants.normal,
    })
  );
  const arrowMotions = arrowRefs.map((arrowRef) =>
    useMotion(arrowRef, {
      initial: arrowVariants.normal,
      enter: arrowVariants.normal,
    })
  );
  const lidMotion = useMotion(lidRef, {
    initial: lidVariants.normal,
    enter: lidVariants.normal,
  });


  const startAnimation = () => {
    for (const pathMotion of pathMotions) {
      pathMotion.apply(pathVariants.animate);
    }
    for (const arrowMotion of arrowMotions) {
      arrowMotion.apply(arrowVariants.animate);
    }
    lidMotion.apply(lidVariants.animate);
  };

  const stopAnimation = () => {
    for (const pathMotion of pathMotions) {
      pathMotion.apply(pathVariants.normal);
    }
    for (const arrowMotion of arrowMotions) {
      arrowMotion.apply(arrowVariants.normal);
    }
    lidMotion.apply(lidVariants.normal);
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

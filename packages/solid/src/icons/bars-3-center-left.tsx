import type { JSX } from "solid-js";
import { createSignal, mergeProps, splitProps } from "solid-js";
import { Motion } from "solid-motionone";
import { resolveTransition, resolveValues } from "@/lib/motion-compat";
import type { IconTrigger } from "@/icon-trigger";
import { useIconTrigger } from "@/lib/use-icon-trigger";
import { cn } from "@/lib/utils";

export interface Bars3CenterLeftIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface Bars3CenterLeftIconProps
  extends Omit<JSX.HTMLAttributes<HTMLDivElement>, "ref"> {
  size?: number;
  ref?: (handle: Bars3CenterLeftIconHandle) => void;
  /** What plays the icon by itself; without it, hover, or only code with a ref. */
  trigger?: IconTrigger;
}

const CREATE_SLIDE_VARIANTS = (delay: number) => ({
  normal: {
    translateX: 0,
    transition: {
      duration: 0.3,
      ease: "easeOut",
    },
  },
  animate: {
    translateX: [0, -3, 0],
    transition: {
      duration: 0.4,
      ease: "easeInOut",
      delay,
    },
  },
});

const CENTER_BAR_VARIANTS = {
  normal: {
    translateX: 0,
    pathLength: 1,
    transition: {
      duration: 0.3,
      ease: "easeOut",
    },
  },
  animate: {
    translateX: [0, -2, 0],
    pathLength: [1, 0.5, 1],
    transition: {
      duration: 0.5,
      ease: "easeInOut",
      delay: 0.05,
    },
  },
};
const Bars3CenterLeftIcon = (rawProps: Bars3CenterLeftIconProps) => {
  const props = mergeProps({ size: 28 }, rawProps);
  const [local, others] = splitProps(props, [
    "class",
    "size",
    "ref",
    "trigger",
  ]);
  const [variant, setVariant] = createSignal("normal");

  const icon = {
    startAnimation: () => setVariant("animate"),
    stopAnimation: () => setVariant("normal"),
  };
  local.ref?.(icon);
  const setRoot = useIconTrigger(
    () => local.trigger ?? (local.ref ? "none" : "hover"),
    icon
  );

  return (
    <div
      class={cn(local.class)}
      ref={setRoot}
      {...others}
    >
      <svg
        fill="none"
        height={local.size}
        stroke="currentColor"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="1.5"
        viewBox="0 0 24 24"
        width={local.size}
        xmlns="http://www.w3.org/2000/svg"
      >
        <Motion.path
          pathLength="1"
          animate={resolveValues(CREATE_SLIDE_VARIANTS(0), variant())}
          d="M3.75 6.75h16.5"
          transition={resolveTransition(CREATE_SLIDE_VARIANTS(0), variant())}
        />
        <Motion.path
          pathLength="1"
          animate={resolveValues(CENTER_BAR_VARIANTS, variant())}
          d="M3.75 12H12"
          transition={resolveTransition(CENTER_BAR_VARIANTS, variant())}
        />
        <Motion.path
          pathLength="1"
          animate={resolveValues(CREATE_SLIDE_VARIANTS(0.1), variant())}
          d="M3.75 17.25h16.5"
          transition={resolveTransition(CREATE_SLIDE_VARIANTS(0.1), variant())}
        />
      </svg>
    </div>
  );
};

export { Bars3CenterLeftIcon };

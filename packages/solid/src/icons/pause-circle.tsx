import type { JSX } from "solid-js";
import { createSignal, mergeProps, splitProps } from "solid-js";
import { Motion } from "solid-motionone";
import { resolveTransition, resolveValues } from "@/lib/motion-compat";
import type { IconTrigger } from "@/icon-trigger";
import { useIconTrigger } from "@/lib/use-icon-trigger";
import { cn } from "@/lib/utils";

export interface PauseCircleIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface PauseCircleIconProps
  extends Omit<JSX.HTMLAttributes<HTMLDivElement>, "ref"> {
  size?: number;
  ref?: (handle: PauseCircleIconHandle) => void;
  /** What plays the icon by itself; without it, hover, or only code with a ref. */
  trigger?: IconTrigger;
}

const BASE_VARIANTS = {
  normal: {
    y: 0,
  },
};

const BASE_TRANSITION = {
  transition: {
    times: [0, 0.2, 0.5, 1],
    duration: 0.5,
    stiffness: 260,
    damping: 20,
  },
};

const LEFT_BAR_VARIANTS = {
  ...BASE_VARIANTS,
  animate: {
    y: [0, 2, 0, 0],
    ...BASE_TRANSITION,
  },
};

const RIGHT_BAR_VARIANTS = {
  ...BASE_VARIANTS,
  animate: {
    y: [0, 0, 2, 0],
    ...BASE_TRANSITION,
  },
};
const PauseCircleIcon = (rawProps: PauseCircleIconProps) => {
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
        <path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
        <Motion.path
          animate={resolveValues(LEFT_BAR_VARIANTS, variant())}
          d="M9.75 9v6"
          transition={resolveTransition(LEFT_BAR_VARIANTS, variant())}
        />
        <Motion.path
          animate={resolveValues(RIGHT_BAR_VARIANTS, variant())}
          d="M14.25 9v6"
          transition={resolveTransition(RIGHT_BAR_VARIANTS, variant())}
        />
      </svg>
    </div>
  );
};

export { PauseCircleIcon };

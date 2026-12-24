import type { JSX } from "solid-js";
import { createSignal, mergeProps, splitProps } from "solid-js";
import { Motion } from "solid-motionone";
import { resolveTransition, resolveValues } from "@/lib/motion-compat";
import type { IconTrigger } from "@/icon-trigger";
import { useIconTrigger } from "@/lib/use-icon-trigger";
import { cn } from "@/lib/utils";

export interface ChevronUpDownIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface ChevronUpDownIconProps
  extends Omit<JSX.HTMLAttributes<HTMLDivElement>, "ref"> {
  size?: number;
  ref?: (handle: ChevronUpDownIconHandle) => void;
  /** What plays the icon by itself; without it, hover, or only code with a ref. */
  trigger?: IconTrigger;
}

const UP_CHEVRON_VARIANTS = {
  normal: { translateY: 0 },
  animate: {
    translateY: [0, -2, 0],
    transition: {
      duration: 0.5,
      times: [0, 0.4, 1],
    },
  },
};

const DOWN_CHEVRON_VARIANTS = {
  normal: { translateY: 0 },
  animate: {
    translateY: [0, 2, 0],
    transition: {
      duration: 0.5,
      times: [0, 0.4, 1],
    },
  },
};
const ChevronUpDownIcon = (rawProps: ChevronUpDownIconProps) => {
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
          animate={resolveValues(UP_CHEVRON_VARIANTS, variant())}
          d="M8.25 9 12 5.25 15.75 9"
          transition={resolveTransition(UP_CHEVRON_VARIANTS, variant())}
        />
        <Motion.path
          animate={resolveValues(DOWN_CHEVRON_VARIANTS, variant())}
          d="M8.25 15 12 18.75 15.75 15"
          transition={resolveTransition(DOWN_CHEVRON_VARIANTS, variant())}
        />
      </svg>
    </div>
  );
};

export { ChevronUpDownIcon };

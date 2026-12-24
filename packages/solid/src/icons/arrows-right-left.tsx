import type { JSX } from "solid-js";
import { createSignal, mergeProps, splitProps } from "solid-js";
import { Motion } from "solid-motionone";
import { resolveTransition, resolveValues } from "@/lib/motion-compat";
import type { IconTrigger } from "@/icon-trigger";
import { useIconTrigger } from "@/lib/use-icon-trigger";
import { cn } from "@/lib/utils";

export interface ArrowsRightLeftIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface ArrowsRightLeftIconProps
  extends Omit<JSX.HTMLAttributes<HTMLDivElement>, "ref"> {
  size?: number;
  ref?: (handle: ArrowsRightLeftIconHandle) => void;
  /** What plays the icon by itself; without it, hover, or only code with a ref. */
  trigger?: IconTrigger;
}

const LEFT_ARROW_VARIANTS = {
  normal: { translateX: 0 },
  animate: {
    translateX: [0, -2, 0],
    transition: {
      duration: 0.5,
      times: [0, 0.4, 1],
    },
  },
};

const RIGHT_ARROW_VARIANTS = {
  normal: { translateX: 0 },
  animate: {
    translateX: [0, 2, 0],
    transition: {
      duration: 0.5,
      times: [0, 0.4, 1],
    },
  },
};
const ArrowsRightLeftIcon = (rawProps: ArrowsRightLeftIconProps) => {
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
        <Motion.g
          animate={resolveValues(LEFT_ARROW_VARIANTS, variant())}
          transition={resolveTransition(LEFT_ARROW_VARIANTS, variant())}
        >
          <path d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5" />
        </Motion.g>
        <Motion.g
          animate={resolveValues(RIGHT_ARROW_VARIANTS, variant())}
          transition={resolveTransition(RIGHT_ARROW_VARIANTS, variant())}
        >
          <path d="M16.5 3L21 7.5m0 0L16.5 12M21 7.5H7.5" />
        </Motion.g>
      </svg>
    </div>
  );
};

export { ArrowsRightLeftIcon };

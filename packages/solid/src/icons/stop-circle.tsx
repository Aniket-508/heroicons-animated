import type { JSX } from "solid-js";
import { createSignal, mergeProps, splitProps } from "solid-js";
import { Motion } from "solid-motionone";
import { resolveTransition, resolveValues } from "@/lib/motion-compat";
import type { IconTrigger } from "@/icon-trigger";
import { useIconTrigger } from "@/lib/use-icon-trigger";
import { cn } from "@/lib/utils";

export interface StopCircleIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface StopCircleIconProps
  extends Omit<JSX.HTMLAttributes<HTMLDivElement>, "ref"> {
  size?: number;
  ref?: (handle: StopCircleIconHandle) => void;
  /** What plays the icon by itself; without it, hover, or only code with a ref. */
  trigger?: IconTrigger;
}

const VARIANTS = {
  normal: {
    scale: 1,
  },
  animate: {
    scale: [1, 0.9, 1],
    transition: {
      duration: 0.2,
      ease: "easeInOut",
    },
  },
};
const StopCircleIcon = (rawProps: StopCircleIconProps) => {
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
      <Motion.svg
        animate={resolveValues(VARIANTS, variant())}
        fill="none"
        height={local.size}
        stroke="currentColor"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="1.5"
        style={{ "transform-box": "fill-box", "transform-origin": "center" }}
        transition={resolveTransition(VARIANTS, variant())}
        viewBox="0 0 24 24"
        width={local.size}
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
        <path d="M9 9.563C9 9.252 9.252 9 9.563 9h4.874c.311 0 .563.252.563.563v4.874c0 .311-.252.563-.563.563H9.564A.562.562 0 0 1 9 14.437V9.564Z" />
      </Motion.svg>
    </div>
  );
};

export { StopCircleIcon };

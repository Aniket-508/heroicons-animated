import type { JSX } from "solid-js";
import { createSignal, mergeProps, splitProps } from "solid-js";
import { Motion } from "solid-motionone";
import { resolveTransition, resolveValues } from "@/lib/motion-compat";
import type { IconTrigger } from "@/icon-trigger";
import { useIconTrigger } from "@/lib/use-icon-trigger";
import { cn } from "@/lib/utils";

export interface Bars3IconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface Bars3IconProps
  extends Omit<JSX.HTMLAttributes<HTMLDivElement>, "ref"> {
  size?: number;
  ref?: (handle: Bars3IconHandle) => void;
  /** What plays the icon by itself; without it, hover, or only code with a ref. */
  trigger?: IconTrigger;
}

const TRANSITION = {
  duration: 0.3,
  ease: "easeInOut",
};

const CREATE_BAR_VARIANTS = (delay: number) => ({
  normal: {
    scaleX: 1,
    transition: TRANSITION,
  },
  animate: {
    scaleX: [1, 0.6, 1],
    transition: {
      ...TRANSITION,
      delay,
    },
  },
});

const BARS = [
  { d: "M3.75 6.75h16.5", delay: 0 },
  { d: "M3.75 12h16.5", delay: 0.1 },
  { d: "M3.75 17.25h16.5", delay: 0.2 },
] as const;
const Bars3Icon = (rawProps: Bars3IconProps) => {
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
        {BARS.map((bar) => (
          <Motion.path
            animate={resolveValues(CREATE_BAR_VARIANTS(bar.delay), variant())}
            d={bar.d}
            style={{
              "transform-box": "fill-box",
              "transform-origin": "center",
            }}
            transition={resolveTransition(
              CREATE_BAR_VARIANTS(bar.delay),
              variant()
            )}
          />
        ))}
      </svg>
    </div>
  );
};

export { Bars3Icon };

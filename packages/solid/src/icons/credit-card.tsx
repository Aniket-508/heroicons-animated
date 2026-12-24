import type { JSX } from "solid-js";
import { createEffect, createSignal, mergeProps, Show, splitProps } from "solid-js";
import { Motion } from "solid-motionone";
import { resolveTransition, resolveValues } from "@/lib/motion-compat";
import type { IconTrigger } from "@/icon-trigger";
import { useIconTrigger } from "@/lib/use-icon-trigger";
import { cn } from "@/lib/utils";
import type { IconState } from "@/icon-state";
import { states } from "@/states/credit-card";

export interface CreditCardIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface CreditCardIconProps
  extends Omit<JSX.HTMLAttributes<HTMLDivElement>, "ref"> {
  size?: number;
  ref?: (handle: CreditCardIconHandle) => void;
  /** What plays the icon by itself; without it, hover, or only code with a ref. */
  trigger?: IconTrigger;
  /** What the icon shows; while it isn't idle, nothing else plays the icon. */
  state?: IconState;
}

const LINE_VARIANTS = {
  visible: (index: number) => ({
    pathLength: 1,
    opacity: 1,
    transition: { delay: index * 0.1, duration: 0.3 },
  }),
  hidden: (index: number) => ({
    pathLength: 0,
    opacity: 0,
    transition: { delay: index * 0.1, duration: 0.3 },
  }),
};

const LINE_ANIMATION_STEP_MS = 400;
const CreditCardIcon = (rawProps: CreditCardIconProps) => {
  const props = mergeProps({ size: 28, state: "idle" as IconState }, rawProps);
  const [local, others] = splitProps(props, [
    "class",
    "size",
    "ref",
    "trigger",
    "state",
  ]);
  const [variant, setVariant] = createSignal("visible");

  const runLineAnimation = () => {
    setVariant("hidden");
    setTimeout(() => {
      setVariant("visible");
    }, LINE_ANIMATION_STEP_MS);
  };

  const icon = {
    startAnimation: () => {
      if (local.state === "idle") runLineAnimation();
    },
    stopAnimation: () => setVariant("visible"),
  };
  local.ref?.(icon);
  const setRoot = useIconTrigger(
    () => local.trigger ?? (local.ref ? "none" : "hover"),
    icon
  );
  createEffect(() => {
    if (local.state !== "idle") icon.stopAnimation();
  });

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
        <Show
          fallback={
            <g innerHTML={local.state === "idle" ? "" : states[local.state]} />
          }
          when={local.state === "idle"}
        >
          <path d="M2.25 8.25h19.5M2.25 9h19.5M4.5 19.5h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z" />
          {[
            { d: "M5.25 14.25h6", index: 0 },
            { d: "M5.25 16.5h3", index: 1 },
          ].map((line) => (
            <Motion.path
            pathLength="1"
              animate={resolveValues(LINE_VARIANTS, variant(), line.index)}
              d={line.d}
              initial="visible"
              transition={resolveTransition(LINE_VARIANTS, variant(), line.index)}
            />
          ))}
        </Show>
      </svg>
    </div>
  );
};

export { CreditCardIcon };

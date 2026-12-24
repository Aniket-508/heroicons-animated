import type { JSX } from "solid-js";
import { createEffect, createSignal, mergeProps, Show, splitProps } from "solid-js";
import { Motion } from "solid-motionone";
import { resolveTransition, resolveValues } from "@/lib/motion-compat";
import type { IconTrigger } from "@/icon-trigger";
import { useIconTrigger } from "@/lib/use-icon-trigger";
import { cn } from "@/lib/utils";
import type { IconState } from "@/icon-state";
import { states } from "@/states/shield-check";

export interface ShieldCheckIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface ShieldCheckIconProps
  extends Omit<JSX.HTMLAttributes<HTMLDivElement>, "ref"> {
  size?: number;
  ref?: (handle: ShieldCheckIconHandle) => void;
  /** What plays the icon by itself; without it, hover, or only code with a ref. */
  trigger?: IconTrigger;
  /** What the icon shows; while it isn't idle, nothing else plays the icon. */
  state?: IconState;
}

const PATH_VARIANTS = {
  normal: {
    pathLength: 1,
    opacity: 1,
    transition: {
      duration: 0.3,
    },
  },
  animate: {
    pathLength: [0, 1],
    opacity: [0, 1],
    transition: {
      pathLength: { duration: 0.4, ease: "easeInOut" },
      opacity: { duration: 0.4, ease: "easeInOut" },
    },
  },
};
const ShieldCheckIcon = (rawProps: ShieldCheckIconProps) => {
  const props = mergeProps({ size: 28, state: "idle" as IconState }, rawProps);
  const [local, others] = splitProps(props, [
    "class",
    "size",
    "ref",
    "trigger",
    "state",
  ]);
  const [variant, setVariant] = createSignal("normal");

  const icon = {
    startAnimation: () => {
      if (local.state === "idle") setVariant("animate");
    },
    stopAnimation: () => setVariant("normal"),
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
          <path d="M12 2.71411C9.8495 4.75073 6.94563 5.99986 3.75 5.99986C3.69922 5.99986 3.64852 5.99955 3.59789 5.99892C3.2099 7.17903 3 8.43995 3 9.74991C3 15.3414 6.82432 20.0397 12 21.3719C17.1757 20.0397 21 15.3414 21 9.74991C21 8.43995 20.7901 7.17903 20.4021 5.99892C20.3515 5.99955 20.3008 5.99986 20.25 5.99986C17.0544 5.99986 14.1505 4.75073 12 2.71411Z" />
          <Motion.path
            pathLength="1"
            animate={resolveValues(PATH_VARIANTS, variant())}
            d="M9 12.7498L11.25 14.9998L15 9.74985"
            transition={resolveTransition(PATH_VARIANTS, variant())}
          />
        </Show>
      </svg>
    </div>
  );
};

export { ShieldCheckIcon };

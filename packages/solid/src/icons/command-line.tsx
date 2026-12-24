import type { JSX } from "@solidjs/web";
import { createEffect, createSignal, merge, omit, Show } from "solid-js";
import { Motion } from "@/lib/motion";
import { resolveTransition, resolveValues } from "@/lib/variants";
import type { IconTrigger } from "@/icon-trigger";
import { useIconTrigger } from "@/lib/use-icon-trigger";
import type { IconState } from "@/icon-state";
import { states } from "@/states/command-line";

export interface CommandLineIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface CommandLineIconProps
  extends Omit<JSX.HTMLAttributes<HTMLDivElement>, "ref"> {
  size?: number;
  ref?: (handle: CommandLineIconHandle) => void;
  /** What plays the icon by itself; without it, hover, or only code with a ref. */
  trigger?: IconTrigger;
  /** What the icon shows; while it isn't idle, nothing else plays the icon. */
  state?: IconState;
}

const TEXT_VARIANTS = {
  normal: {
    opacity: 1,
  },
  animate: {
    opacity: [1, 0, 1],
    transition: {
      duration: 0.8,
      ease: "linear",
      repeat: Number.POSITIVE_INFINITY,
    },
  },
};
const CommandLineIcon = (rawProps: CommandLineIconProps) => {
  const props = merge({ size: 28, state: "idle" as IconState }, rawProps);
  const local = props;
  const others = omit(props,
    "class",
    "size",
    "ref",
    "trigger",
    "state",
  );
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
  createEffect(
    () => local.state,
    (state) => {
      if (state !== "idle") icon.stopAnimation();
    }
  );

  return (
    <div
      class={local.class}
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
          <path d="M5.25 20.25H18.75C19.9926 20.25 21 19.2426 21 18V6C21 4.75736 19.9926 3.75 18.75 3.75H5.25C4.00736 3.75 3 4.75736 3 6V18C3 19.2426 4.00736 20.25 5.25 20.25Z" />
          <path d="M6.75 7.5L9.75 9.75L6.75 12" />
          <Motion.path
            animate={resolveValues(TEXT_VARIANTS, variant())}
            d="M11.25 12H14.25"
            transition={resolveTransition(TEXT_VARIANTS, variant())}
          />
        </Show>
      </svg>
    </div>
  );
};

export { CommandLineIcon };

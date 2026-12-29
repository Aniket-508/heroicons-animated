import type { JSX } from "@solidjs/web";
import { createEffect, createSignal, merge, omit, Show } from "solid-js";
import { Motion } from "@/lib/motion";
import { resolveTransition, resolveValues } from "@/lib/variants";
import type { IconTrigger } from "@/icon-trigger";
import { useIconTrigger } from "@/lib/use-icon-trigger";
import type { IconState } from "@/icon-state";
import { states } from "@/states/code-bracket";

export interface CodeBracketIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface CodeBracketIconProps
  extends Omit<JSX.HTMLAttributes<HTMLDivElement>, "ref"> {
  size?: number;
  ref?: (handle: CodeBracketIconHandle) => void;
  /** What plays the icon by itself; without it, hover, or only code with a ref. */
  trigger?: IconTrigger;
  /** What the icon shows; while it isn't idle, nothing else plays the icon. */
  state?: IconState;
}

const VARIANTS = {
  normal: {
    opacity: 1,
    pathLength: 1,
    pathOffset: 0,
    transition: {
      duration: 0.4,
      opacity: { duration: 0.1 },
    },
  },
  animate: {
    opacity: [0, 1],
    pathLength: [0, 1],
    pathOffset: [1, 0],
    transition: {
      duration: 0.6,
      ease: "linear",
      opacity: { duration: 0.1 },
    },
  },
};
const CodeBracketIcon = (rawProps: CodeBracketIconProps) => {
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
          <Motion.path
            pathLength="1"
            animate={resolveValues(VARIANTS, variant())}
            d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5"
            transition={resolveTransition(VARIANTS, variant())}
          />
        </Show>
      </svg>
    </div>
  );
};

export { CodeBracketIcon };

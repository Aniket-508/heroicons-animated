import type { JSX } from "@solidjs/web";
import { createEffect, createSignal, merge, omit, Show } from "solid-js";
import { Motion } from "@/lib/motion";
import { resolveTransition, resolveValues } from "@/lib/variants";
import type { IconTrigger } from "@/icon-trigger";
import { useIconTrigger } from "@/lib/use-icon-trigger";
import type { IconState } from "@/icon-state";
import { states } from "@/states/cloud-arrow-down";

export interface CloudArrowDownIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface CloudArrowDownIconProps
  extends Omit<JSX.HTMLAttributes<HTMLDivElement>, "ref"> {
  size?: number;
  ref?: (handle: CloudArrowDownIconHandle) => void;
  /** What plays the icon by itself; without it, hover, or only code with a ref. */
  trigger?: IconTrigger;
  /** What the icon shows; while it isn't idle, nothing else plays the icon. */
  state?: IconState;
}

const ARROW_VARIANTS = {
  normal: { translateY: 0 },
  animate: {
    translateY: [0, 2, 0],
    transition: {
      duration: 0.5,
      times: [0, 0.4, 1],
    },
  },
};
const CloudArrowDownIcon = (rawProps: CloudArrowDownIconProps) => {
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
          <path d="M6.75 19.5a4.5 4.5 0 0 1-1.41-8.775 5.25 5.25 0 0 1 10.233-2.33 3 3 0 0 1 3.758 3.848A3.752 3.752 0 0 1 18 19.5H6.75Z" />
          <Motion.path
            animate={resolveValues(ARROW_VARIANTS, variant())}
            d="M12 9.75v6.75m0 0-3-3m3 3 3-3"
            transition={resolveTransition(ARROW_VARIANTS, variant())}
          />
        </Show>
      </svg>
    </div>
  );
};

export { CloudArrowDownIcon };

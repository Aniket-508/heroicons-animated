import type { JSX } from "solid-js";
import { createEffect, createSignal, mergeProps, Show, splitProps } from "solid-js";
import { Motion } from "solid-motionone";
import { resolveTransition, resolveValues } from "@/lib/motion-compat";
import type { IconTrigger } from "@/icon-trigger";
import { useIconTrigger } from "@/lib/use-icon-trigger";
import { cn } from "@/lib/utils";
import type { IconState } from "@/icon-state";
import { states } from "@/states/chat-bubble-left-ellipsis";

export interface ChatBubbleLeftEllipsisIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface ChatBubbleLeftEllipsisIconProps
  extends Omit<JSX.HTMLAttributes<HTMLDivElement>, "ref"> {
  size?: number;
  ref?: (handle: ChatBubbleLeftEllipsisIconHandle) => void;
  /** What plays the icon by itself; without it, hover, or only code with a ref. */
  trigger?: IconTrigger;
  /** What the icon shows; while it isn't idle, nothing else plays the icon. */
  state?: IconState;
}

const DOT_VARIANTS = {
  normal: {
    opacity: 1,
  },
  animate: (custom: number) => ({
    opacity: [1, 0, 0, 1, 1, 0, 0, 1],
    transition: {
      opacity: {
        times: [
          0,
          0.1,
          0.1 + custom * 0.1,
          0.1 + custom * 0.1 + 0.1,
          0.5,
          0.6,
          0.6 + custom * 0.1,
          0.6 + custom * 0.1 + 0.1,
        ],
        duration: 1.5,
      },
    },
  }),
};
const ChatBubbleLeftEllipsisIcon = (
  rawProps: ChatBubbleLeftEllipsisIconProps
) => {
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
          {[
            {
              d: "M8.625 9.75a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0",
              index: 0,
            },
            {
              d: "M12.75 9.75a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0",
              index: 1,
            },
            {
              d: "M16.875 9.75a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0",
              index: 2,
            },
          ].map((dot) => (
            <Motion.path
              animate={resolveValues(DOT_VARIANTS, variant(), dot.index)}
              d={dot.d}
              transition={resolveTransition(DOT_VARIANTS, variant(), dot.index)}
            />
          ))}
          <path d="M2.25 12.76c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 0 1 .778-.332 48.294 48.294 0 0 0 5.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
        </Show>
      </svg>
    </div>
  );
};

export { ChatBubbleLeftEllipsisIcon };

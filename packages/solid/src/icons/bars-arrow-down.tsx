import type { JSX } from "@solidjs/web";
import { createSignal, merge, omit } from "solid-js";
import { Motion } from "@/lib/motion";
import { resolveTransition, resolveValues } from "@/lib/variants";
import { cn } from "@/lib/utils";

export interface BarsArrowDownIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface BarsArrowDownIconProps
  extends Omit<JSX.HTMLAttributes<HTMLDivElement>, "ref"> {
  size?: number;
  ref?: (handle: BarsArrowDownIconHandle) => void;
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
const BarsArrowDownIcon = (rawProps: BarsArrowDownIconProps) => {
  const props = merge({ size: 28 }, rawProps);
  const local = props;
  const others = omit(props,
    "onMouseEnter",
    "onMouseLeave",
    "class",
    "size",
    "ref",
  );
  const [variant, setVariant] = createSignal("normal");
  let isControlled = false;

  if (local.ref) {
    isControlled = true;
    local.ref({
      startAnimation: () => setVariant("animate"),
      stopAnimation: () => setVariant("normal"),
    });
  }

  const handleMouseEnter: JSX.EventHandler<HTMLDivElement, MouseEvent> = (
    e
  ) => {
    if (isControlled) {
      if (typeof local.onMouseEnter === "function") {
        local.onMouseEnter(e);
      }
    } else {
      setVariant("animate");
    }
  };

  const handleMouseLeave: JSX.EventHandler<HTMLDivElement, MouseEvent> = (
    e
  ) => {
    if (isControlled) {
      if (typeof local.onMouseLeave === "function") {
        local.onMouseLeave(e);
      }
    } else {
      setVariant("normal");
    }
  };

  return (
    <div
      class={cn(local.class)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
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
        <path d="M3 4.5h14.25M3 9h9.75M3 13.5h9.75" />
        <Motion.path
          animate={resolveValues(ARROW_VARIANTS, variant())}
          d="M17.25 9v12m0 0-3.75-3.75M17.25 21L21 17.25"
          transition={resolveTransition(ARROW_VARIANTS, variant())}
        />
      </svg>
    </div>
  );
};

export { BarsArrowDownIcon };

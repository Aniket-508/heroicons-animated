import type { JSX } from "@solidjs/web";
import { createSignal, merge, omit } from "solid-js";
import { Motion } from "@/lib/motion";
import { resolveTransition, resolveValues } from "@/lib/variants";
import type { IconTrigger } from "@/icon-trigger";
import { useIconTrigger } from "@/lib/use-icon-trigger";

export interface ChevronDoubleUpIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface ChevronDoubleUpIconProps
  extends Omit<JSX.HTMLAttributes<HTMLDivElement>, "ref"> {
  size?: number;
  ref?: (handle: ChevronDoubleUpIconHandle) => void;
  /** What plays the icon by itself; without it, hover, or only code with a ref. */
  trigger?: IconTrigger;
}

const VARIANTS = {
  normal: { translateY: 0 },
  animate: {
    translateY: [0, -2, 0],
    transition: {
      duration: 0.5,
      times: [0, 0.4, 1],
    },
  },
};
const ChevronDoubleUpIcon = (rawProps: ChevronDoubleUpIconProps) => {
  const props = merge({ size: 28 }, rawProps);
  const local = props;
  const others = omit(props,
    "class",
    "size",
    "ref",
    "trigger",
  );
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
        <Motion.path
          animate={resolveValues(VARIANTS, variant())}
          d="m4.5 18.75 7.5-7.5 7.5 7.5"
          transition={resolveTransition(VARIANTS, variant())}
        />
        <Motion.path
          animate={resolveValues(VARIANTS, variant())}
          d="m4.5 12.75 7.5-7.5 7.5 7.5"
          transition={resolveTransition(VARIANTS, variant())}
        />
      </svg>
    </div>
  );
};

export { ChevronDoubleUpIcon };

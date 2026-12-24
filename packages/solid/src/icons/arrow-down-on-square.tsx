import type { JSX } from "@solidjs/web";
import { createSignal, merge, omit } from "solid-js";
import { Motion } from "@/lib/motion";
import { resolveTransition, resolveValues } from "@/lib/variants";
import type { IconTrigger } from "@/icon-trigger";
import { useIconTrigger } from "@/lib/use-icon-trigger";

export interface ArrowDownOnSquareIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface ArrowDownOnSquareIconProps
  extends Omit<JSX.HTMLAttributes<HTMLDivElement>, "ref"> {
  size?: number;
  ref?: (handle: ArrowDownOnSquareIconHandle) => void;
  /** What plays the icon by itself; without it, hover, or only code with a ref. */
  trigger?: IconTrigger;
}

const ARROW_VARIANTS = {
  normal: { translateY: 0 },
  animate: {
    translateY: [0, -2, 2, 0],
    transition: {
      duration: 0.4,
      ease: "easeInOut",
    },
  },
};
const ArrowDownOnSquareIcon = (rawProps: ArrowDownOnSquareIconProps) => {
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
        <path d="M9 8.25H7.5a2.25 2.25 0 0 0-2.25 2.25v9a2.25 2.25 0 0 0 2.25 2.25h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25H15" />
        <Motion.path
          animate={resolveValues(ARROW_VARIANTS, variant())}
          d="M9 12l3 3m0 0 3-3m-3 3V2.25"
          transition={resolveTransition(ARROW_VARIANTS, variant())}
        />
      </svg>
    </div>
  );
};

export { ArrowDownOnSquareIcon };

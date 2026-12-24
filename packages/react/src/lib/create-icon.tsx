"use client";

import {
  createPlayer,
  drawnAsInitial,
  innerMarkup,
  MOTION_STYLE_KEYS,
  WAITING_DASHES,
  withMark,
} from "@heroicons-animated/shared";
import type {
  IconPlayer,
  IconSpec,
  IconStates,
} from "@heroicons-animated/shared";
import type {
  CSSProperties,
  ForwardRefExoticComponent,
  RefAttributes,
  RefObject,
} from "react";
import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { useIconTrigger } from "@/hooks/use-icon-trigger";
import type {
  AnimatedIconHandle,
  AnimatedIconProps,
  IconState,
  StatefulIconProps,
} from "@/lib/types";
import { cn } from "@/lib/utils";

// A player that sets a visible initial state does so before the browser
// paints; on the server there's nothing to set.
const useClientLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

/** The `<svg>`'s spec attributes as React props (`stroke-width` → `strokeWidth`). */
const svgProps = (spec: IconSpec) => {
  const props: Record<string, unknown> = {};
  for (const [name, value] of Object.entries(spec.svg.attrs)) {
    const prop =
      name === "class"
        ? "className"
        : name.replaceAll(/-(?<letter>[a-z])/gu, (_, letter: string) =>
            letter.toUpperCase()
          );
    props[prop] = value;
  }
  // Motion's own style values (`originX`...) are the player's to set.
  const style = Object.entries(spec.svg.motion?.style ?? {}).filter(
    ([key]) => !MOTION_STYLE_KEYS.has(key)
  );
  if (style.length > 0) {
    props.style = Object.fromEntries(style) as CSSProperties;
  }
  return props;
};

const PULSE = {
  keyframes: [{ opacity: 1 }, { opacity: 0.45 }, { opacity: 1 }],
  options: {
    duration: 1800,
    easing: "ease-in-out",
    iterations: Number.POSITIVE_INFINITY,
  },
};

const SHAKE = {
  keyframes: [0, -6, 5, -3, 2, 0].map((x) => ({
    transform: `translateX(${x}%)`,
  })),
  options: { duration: 400, easing: "ease-in-out", iterations: 1 },
};

/** What the whole icon does in a state, around the motion of its parts. */
const rootMotion = (state: IconState, reduced: boolean) => {
  // A fade isn't movement: with reduced motion it also stands in for the work.
  if (state === "waiting" || (state === "working" && reduced)) {
    return PULSE;
  }
  return state === "failed" && !reduced ? SHAKE : undefined;
};

/**
 * Makes the drawing's player when it's first needed: at once if the drawing
 * doesn't already show how the icon starts, else when it first plays.
 */
const usePlayer = (
  svgRef: RefObject<SVGSVGElement | null>,
  spec: IconSpec,
  drawnIdle: boolean,
  state: IconState
) => {
  const playerRef = useRef<IconPlayer | null>(null);
  // The state the drawing shows, which `state` is ahead of when it changes.
  const shownRef = useRef(state);

  const getPlayer = useCallback(() => {
    if (!playerRef.current && svgRef.current) {
      playerRef.current = createPlayer(svgRef.current, spec, shownRef.current);
    }
    return playerRef.current;
  }, [spec, svgRef]);

  useClientLayoutEffect(() => {
    if (!(drawnIdle && shownRef.current === "idle")) {
      getPlayer();
    }
    return () => {
      playerRef.current?.cancel();
      playerRef.current = null;
    };
  }, [drawnIdle, getPlayer]);

  return { getPlayer, shownRef };
};

/**
 * An animated icon component drawn from its spec: plain SVG markup, played by
 * the shared player on its trigger, through its handle, or by its state.
 */
export function createIcon(
  displayName: string,
  spec: IconSpec & { states: IconStates }
): ForwardRefExoticComponent<
  StatefulIconProps & RefAttributes<AnimatedIconHandle>
>;
export function createIcon(
  displayName: string,
  spec: IconSpec
): ForwardRefExoticComponent<
  AnimatedIconProps & RefAttributes<AnimatedIconHandle>
>;
export function createIcon(displayName: string, iconSpec: IconSpec) {
  const spec = withMark(iconSpec);
  const rootProps = svgProps(spec);
  const drawnIdle = drawnAsInitial(spec);
  const { size: ownSize } = spec;

  const Icon = forwardRef<AnimatedIconHandle, StatefulIconProps>(
    ({ className, size = ownSize, state = "idle", trigger, ...props }, ref) => {
      const ids = useId();
      // The markup stays as first drawn: the player changes the drawing.
      // oxlint-disable-next-line react/hook-use-state
      const [firstState] = useState(state);
      const inner = useMemo(
        () => ({ __html: innerMarkup(spec, { ids, state: firstState }) }),
        [firstState, ids]
      );
      const svgRef = useRef<SVGSVGElement>(null);
      const { getPlayer, shownRef } = usePlayer(svgRef, spec, drawnIdle, state);

      const rootRef = useIconTrigger(
        ref,
        trigger,
        {
          startAnimation: () => getPlayer()?.start(),
          stopAnimation: () => getPlayer()?.stop(),
        },
        state !== "idle"
      );

      useEffect(() => {
        const loops = state === "waiting" || state === "working";
        // An icon that appears failed or done is drawn that way: only a change
        // plays.
        if (shownRef.current === state && !loops) {
          return;
        }
        const player = getPlayer();
        shownRef.current = state;
        const reduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;
        player?.show(state, reduced);
        const motionOfRoot = rootMotion(state, reduced);
        const playing =
          motionOfRoot &&
          rootRef.current?.animate(
            motionOfRoot.keyframes,
            motionOfRoot.options
          );
        return () => playing?.cancel();
      }, [getPlayer, rootRef, shownRef, state]);

      return (
        <div className={cn(className)} ref={rootRef} {...props}>
          <svg
            {...rootProps}
            // The icon's own drawing, attribute values escaped (render.ts):
            // one parse instead of a React element per shape.
            // oxlint-disable-next-line react/no-danger
            dangerouslySetInnerHTML={inner}
            height={size}
            ref={svgRef}
            strokeDasharray={state === "waiting" ? WAITING_DASHES : undefined}
            width={size}
          />
        </div>
      );
    }
  );

  Icon.displayName = displayName;
  return Icon;
}

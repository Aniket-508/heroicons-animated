"use client";

import {
  createPlayer,
  drawnAsInitial,
  innerMarkup,
  MOTION_STYLE_KEYS,
} from "@heroicons-animated/shared";
import type { IconPlayer, IconSpec } from "@heroicons-animated/shared";
import type { CSSProperties, MouseEvent } from "react";
import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useImperativeHandle,
  useLayoutEffect,
  useMemo,
  useRef,
} from "react";

import type { AnimatedIconHandle, AnimatedIconProps } from "@/lib/types";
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

/**
 * An animated icon component drawn from its spec: plain SVG markup, played by
 * the shared player on hover or through its handle. The player is made when
 * the icon first plays, unless its initial state differs from the drawing.
 */
export const createIcon = (displayName: string, spec: IconSpec) => {
  const rootProps = svgProps(spec);
  const lazy = drawnAsInitial(spec);

  const Icon = forwardRef<AnimatedIconHandle, AnimatedIconProps>(
    (
      { onMouseEnter, onMouseLeave, className, size = spec.size, ...props },
      ref
    ) => {
      const ids = useId();
      const inner = useMemo(
        () => ({ __html: innerMarkup(spec, { ids }) }),
        [ids]
      );
      const svgRef = useRef<SVGSVGElement>(null);
      const playerRef = useRef<IconPlayer | null>(null);
      const isControlledRef = useRef(false);

      const play = useCallback((program: "start" | "stop") => {
        if (!playerRef.current && svgRef.current) {
          playerRef.current = createPlayer(svgRef.current, spec);
        }
        return playerRef.current?.[program]();
      }, []);

      useClientLayoutEffect(() => {
        if (!lazy && svgRef.current) {
          playerRef.current = createPlayer(svgRef.current, spec);
        }
        return () => {
          playerRef.current?.cancel();
          playerRef.current = null;
        };
      }, []);

      useImperativeHandle(ref, () => {
        isControlledRef.current = true;

        return {
          startAnimation: () => play("start"),
          stopAnimation: () => play("stop"),
        };
      });

      const handleMouseEnter = useCallback(
        (event: MouseEvent<HTMLDivElement>) => {
          if (isControlledRef.current) {
            onMouseEnter?.(event);
          } else {
            play("start");
          }
        },
        [onMouseEnter, play]
      );

      const handleMouseLeave = useCallback(
        (event: MouseEvent<HTMLDivElement>) => {
          if (isControlledRef.current) {
            onMouseLeave?.(event);
          } else {
            play("stop");
          }
        },
        [onMouseLeave, play]
      );

      return (
        <div
          className={cn(className)}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          {...props}
        >
          <svg
            {...rootProps}
            // The icon's own drawing, attribute values escaped (render.ts):
            // one parse instead of a React element per shape.
            // oxlint-disable-next-line react/no-danger
            dangerouslySetInnerHTML={inner}
            height={size}
            ref={svgRef}
            width={size}
          />
        </div>
      );
    }
  );

  Icon.displayName = displayName;
  return Icon;
};

/**
 * An icon drawn and animated from its spec by Motion for React, as the
 * hand-written React components it was recorded from did: the reference
 * `pnpm icons:compare` holds the shared player to.
 */
import { motion, useAnimation } from "motion/react";
import { forwardRef, useId, useImperativeHandle } from "react";
import type { ReactNode } from "react";

import type {
  IconSpec,
  SpecNode,
  StartCall,
  Step,
} from "../../packages/shared/src/spec";

interface SpecIconHandle {
  startAnimation: () => Promise<void>;
  stopAnimation: () => Promise<void>;
}

const SpecIcon = forwardRef<SpecIconHandle, { spec: IconSpec }>(
  ({ spec }, ref) => {
    // A spec's controls never change in number, so the hooks run in a
    // stable order.
    const controls = Object.fromEntries(
      // oxlint-disable-next-line react/hooks
      spec.controls.map((id) => [id, useAnimation()])
    );
    const ids = useId();

    const start = (call: StartCall) => {
      const used = controls[call.controls];
      if (!used) {
        throw new Error(`unknown controls ${call.controls}`);
      }
      if ("label" in call) {
        return used.start(call.label, call.transition);
      }
      if ("target" in call) {
        return used.start(call.target, call.transition);
      }
      // Each node is its own `custom`, so it gets its own target.
      return used.start(
        (id: string) => call.targets[id] ?? {},
        call.transition
      );
    };

    // A step's calls run together; the next waits for all of them. A lone
    // call is awaited as the components wrote it (`await controls.start(…)`),
    // so the next step starts on the same tick as theirs did.
    const play = async (steps: Step[]) => {
      for (const [only, ...more] of steps) {
        if (only) {
          // oxlint-disable-next-line no-await-in-loop
          await (more.length === 0
            ? start(only)
            : Promise.all([only, ...more].map(start)));
        }
      }
    };

    useImperativeHandle(ref, () => ({
      startAnimation: () => play(spec.start),
      stopAnimation: () => play(spec.stop),
    }));

    const draw = (
      node: SpecNode,
      extra: Record<string, unknown> = {}
    ): ReactNode => {
      const children = node.children?.map((child) => draw(child));
      const { motion: animated } = node;
      const attrs = Object.fromEntries(
        Object.entries(node.attrs).map(([name, value]) => [
          name,
          value.replaceAll(/:id(?<n>\d+):/gu, `${ids}$<n>`),
        ])
      );
      if (!animated) {
        const Tag = node.tag;
        return (
          <Tag key={node.id} {...attrs} {...extra}>
            {children}
          </Tag>
        );
      }
      const Tag = motion[node.tag] as unknown as string;
      return (
        <Tag
          key={node.id}
          {...attrs}
          {...extra}
          animate={
            animated.controls === undefined
              ? animated.animate
              : controls[animated.controls]
          }
          custom={node.id}
          initial={animated.initial}
          style={animated.style}
          transition={animated.transition}
          variants={animated.variants}
        >
          {children}
        </Tag>
      );
    };

    return <div>{draw(spec.svg, { height: spec.size, width: spec.size })}</div>;
  }
);

SpecIcon.displayName = "SpecIcon";

export { SpecIcon };

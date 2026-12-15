/**
 * An icon drawn and animated from its spec alone, written as the React
 * components are. Recording it must give back the spec it was made from: the
 * round trip that shows a spec holds everything the component hands Motion.
 */
import { motion, useAnimation } from "motion/react";
import { forwardRef, useImperativeHandle } from "react";
import type { ReactNode } from "react";

import type { IconSpec, SpecNode, Step } from "../../packages/shared/src/spec";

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

    // A step's calls run together; the next waits for all of them.
    const play = async (steps: Step[]) => {
      for (const step of steps) {
        // oxlint-disable-next-line no-await-in-loop
        await Promise.all(
          step.map((call) => {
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
          })
        );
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
      if (!animated) {
        const Tag = node.tag;
        return (
          <Tag key={node.id} {...node.attrs} {...extra}>
            {children}
          </Tag>
        );
      }
      const Tag = motion[node.tag] as unknown as string;
      return (
        <Tag
          key={node.id}
          {...node.attrs}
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

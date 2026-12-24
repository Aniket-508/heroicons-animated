/**
 * The browser side of the motion comparison: draws an icon twice, by Motion
 * for React from its spec (the reference) and as the React package's
 * component (the shared player), plays both on the same frame and records
 * every animated value of both drawings each frame.
 */
import { createElement, createRef, Fragment } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";

import * as Icons from "../../packages/react/src/icons/index";
import type { IconSpec } from "../../packages/shared/src/spec";
import { withMark } from "../../packages/shared/src/states";
import { firstDifference, frames } from "./frames";
import { SpecIcon } from "./spec-icon";

interface Handle {
  startAnimation: () => unknown;
  stopAnimation: () => unknown;
}

const parse = (text: string): IconSpec =>
  JSON.parse(text, (_, value) =>
    value === "Infinity" ? Number.POSITIVE_INFINITY : value
  );

declare global {
  interface Window {
    compare: (
      component: string,
      specText: string,
      startMs: number,
      stopMs: number
    ) => Promise<{ frames: number; first?: string }>;
    /** Whether both drawings' pixels match (screenshots, taken by the runner). */
    drawnAlike: () => Promise<boolean>;
  }
}

window.compare = async (component, specText, startMs, stopMs) => {
  const spec = withMark(parse(specText));
  // Export names keep the React package's casing (`Squares2X2Icon`).
  const key = Object.keys(Icons).find(
    (name) => name.toLowerCase() === component.toLowerCase()
  );
  const Icon = key ? (Icons as Record<string, unknown>)[key] : undefined;
  if (!Icon) {
    return { first: `no component ${component}`, frames: 0 };
  }
  const host = document.createElement("div");
  document.body.append(host);
  const reference = createRef<Handle>();
  const ref = createRef<Handle>();
  const root = createRoot(host);
  flushSync(() => {
    root.render(
      createElement(
        Fragment,
        null,
        createElement(SpecIcon, { ref: reference, spec }),
        createElement(Icon as never, { ref, size: spec.size })
      )
    );
  });
  const [reactSvg, fromSpec] = host.querySelectorAll(":scope > div > svg");
  if (!(reactSvg && fromSpec)) {
    return { first: "an svg is missing", frames: 0 };
  }
  for (const [svg, role] of [
    [reactSvg, "reference"],
    [fromSpec, "tested"],
  ] as const) {
    if (svg.parentElement) {
      svg.parentElement.dataset.compare = role;
    }
  }
  // Let both settle at their initial state, which must look the same: the
  // React icons make their player when first played if the spec says the
  // plain drawing already shows it.
  await frames([reactSvg, fromSpec], 50);
  if (!(await window.drawnAlike())) {
    root.unmount();
    host.remove();
    return { first: "drawn differently before playing", frames: 0 };
  }

  const run = (play: () => void, milliseconds: number) => {
    const { promise, resolve } = Promise.withResolvers<string[][][]>();
    // From a task, as an event would: inside Motion's own frame, Motion for
    // React has yet to set initial values and jumps to the end of some.
    setTimeout(() => {
      play();
      resolve(frames([reactSvg, fromSpec], milliseconds));
    }, 0);
    return promise;
  };
  const recorded = [
    ...(await run(() => {
      reference.current?.startAnimation();
      ref.current?.startAnimation();
    }, startMs)),
    ...(await run(() => {
      reference.current?.stopAnimation();
      ref.current?.stopAnimation();
    }, stopMs)),
  ];
  root.unmount();
  host.remove();

  return { first: firstDifference(recorded), frames: recorded.length };
};

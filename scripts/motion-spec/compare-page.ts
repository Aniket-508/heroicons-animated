/**
 * The browser side of the motion comparison: draws an icon twice, by Motion
 * for React from its spec (the reference) and as the React package's
 * component (the shared player), plays both on the same frame and records
 * every animated value of both drawings each frame.
 */
import { frame } from "motion";
import { createElement, createRef, Fragment } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";

import * as Icons from "../../packages/react/src/icons/index";
import type { IconSpec } from "../../packages/shared/src/spec";
import { SpecIcon } from "./spec-icon";

interface Handle {
  startAnimation: () => unknown;
  stopAnimation: () => unknown;
}

/** Ids differ per drawing by design; everything else must match. */
const normal = (value: string) =>
  value
    .replaceAll(/(?:ha\d+-|:r[0-9a-z]+:|«r[0-9a-z]+»|_r_[0-9a-z]+_)\d*/gu, "ID")
    .replaceAll(/-?\d+\.\d+/gu, (number) =>
      String(Math.round(Number(number) * 100) / 100)
    )
    .replaceAll(/\s+/gu, " ")
    .trim();

/** Presentation the drawing shows, read from computed style, not markup. */
const SHOWN = [
  "opacity",
  "transform",
  "transformOrigin",
  "strokeDasharray",
  "strokeDashoffset",
  "strokeWidth",
  "fill",
  "fillOpacity",
  "stroke",
  "visibility",
] as const;

/** Attributes that are presentation, compared through computed style instead. */
const STYLED = new Set([
  "class",
  "height",
  "width",
  "style",
  "opacity",
  "stroke-dasharray",
  "stroke-dashoffset",
  "stroke-width",
  "fill",
  "fill-opacity",
  "transform-origin",
]);

/**
 * What a node shows: its geometry attributes and its computed presentation.
 * Motion writes the same value differently on the two paths (an attribute or
 * a style, `1px` or `1`), so the markup itself isn't compared.
 */
const snapshot = (svg: Element) =>
  [svg, ...svg.querySelectorAll("*")].map((element) => {
    const computed = getComputedStyle(element);
    const attributes = [...element.attributes]
      .filter(({ name }) => !STYLED.has(name))
      .map(({ name, value }) => `${name}=${value}`)
      .toSorted();
    const shown = SHOWN.map((key) => `${key}=${computed[key]}`);
    return normal([...attributes, ...shown].join(" "));
  });

const frames = (svgs: Element[], milliseconds: number) => {
  const { promise, resolve } = Promise.withResolvers<string[][][]>();
  const recorded: string[][][] = [];
  const until = performance.now() + milliseconds;
  const sample = () => {
    recorded.push(svgs.map(snapshot));
    if (performance.now() < until) {
      frame.postRender(sample);
    } else {
      resolve(recorded);
    }
  };
  frame.postRender(sample);
  return promise;
};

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
  const spec = parse(specText);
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
    frame.read(() => {
      play();
      resolve(frames([reactSvg, fromSpec], milliseconds));
    });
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

  // Each value may sit one frame off React's: Motion starts a variant
  // child's animation, or the step after an `await`, a frame apart on the
  // two paths. Anything beyond that is a difference.
  for (const [index, [, drawn]] of recorded.entries()) {
    for (const [node, value] of (drawn ?? []).entries()) {
      const near = [index - 1, index, index + 1].map(
        (at) => recorded[at]?.[0]?.[node]
      );
      if (!near.includes(value)) {
        return {
          first: `frame ${index}, node ${node}\n    react: ${near[1]}\n    spec:  ${value}`,
          frames: recorded.length,
        };
      }
    }
  }
  return { frames: recorded.length };
};

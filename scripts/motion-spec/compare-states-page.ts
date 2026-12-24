/**
 * The browser side of the states comparison: draws an icon as the registry's
 * component (Motion for React, the reference) and as the React package's (the
 * shared player), moves both through the states and records every frame.
 */
import { frame } from "motion";
import { createElement, Fragment } from "react";
import type { ComponentType } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import * as Registry from "registry-icons";

import * as Icons from "../../packages/react/src/icons/index";
import type { IconState } from "../../packages/react/src/lib/types";
import { firstDifference, frames } from "./frames";

type Icon = ComponentType<{ state: IconState }>;

declare global {
  interface Window {
    compareStates: (
      component: string
    ) => Promise<{ first?: string; frames: number }>;
  }
}

/** Every state from every other kind: at rest, looping, marked. */
const WALK: IconState[] = [
  "idle",
  "waiting",
  "working",
  "done",
  "failed",
  "working",
  "failed",
  "idle",
  "done",
  "waiting",
  "idle",
];
const STATES: IconState[] = ["idle", "waiting", "working", "failed", "done"];
const STEP_MS = 700;

/**
 * What a node looks like. An idle icon makes its player when it first plays,
 * so until then it lacks what Motion sets without a visible effect: anything
 * about a hidden node, the origin of no transform, one dash for a whole path.
 */
const looks = (value: string) => {
  const opacity = Number(value.match(/(?:^| )opacity=(?<number>\S+)/u)?.[1]);
  if (opacity < 0.005) {
    return "hidden";
  }
  const seen = value.replace(
    /pathLength=1 (?<rest>.*)strokeDasharray=1px, [01]px strokeDashoffset=0px/u,
    "$<rest>strokeDasharray=none strokeDashoffset=0px"
  );
  return seen.includes("transform=none")
    ? seen.replace(/transformOrigin=\S+ \S+ /u, "")
    : seen;
};

const difference = (recorded: string[][][]) =>
  firstDifference(
    recorded.map((svgs) => svgs.map((nodes) => nodes.map(looks)))
  );

window.compareStates = async (component) => {
  const [Reference, Tested] = [Registry, Icons].map(
    (icons) => (icons as unknown as Record<string, Icon>)[component]
  );
  if (!(Reference && Tested)) {
    return { first: `no component ${component}`, frames: 0 };
  }
  const mount = () => {
    const host = document.createElement("div");
    document.body.append(host);
    const root = createRoot(host);
    const show = (state: IconState) =>
      flushSync(() => {
        root.render(
          createElement(
            Fragment,
            null,
            createElement(Reference, { state }),
            createElement(Tested, { state })
          )
        );
      });
    const record = (state: IconState, milliseconds: number) => {
      const { promise, resolve } = Promise.withResolvers<string[][][]>();
      frame.read(() => {
        show(state);
        resolve(
          frames([...host.querySelectorAll(":scope > div > svg")], milliseconds)
        );
      });
      return promise;
    };
    const unmount = () => {
      root.unmount();
      host.remove();
    };
    return { record, unmount };
  };

  let total = 0;
  const walk = mount();
  for (const [index, state] of WALK.entries()) {
    // Each state plays from where the one before it left the icon.
    // oxlint-disable-next-line no-await-in-loop
    const recorded = await walk.record(state, STEP_MS);
    total += recorded.length;
    const first = difference(recorded);
    if (first) {
      walk.unmount();
      return {
        first: `${WALK[index - 1] ?? "nothing"} to ${state}, ${first}`,
        frames: total,
      };
    }
  }
  walk.unmount();

  // Drawn in a state from the start.
  for (const state of STATES) {
    const fresh = mount();
    // One icon at a time: they share the page's frame loop.
    // oxlint-disable-next-line no-await-in-loop
    const recorded = await fresh.record(state, STEP_MS / 2);
    fresh.unmount();
    total += recorded.length;
    const first = difference(recorded);
    if (first) {
      return { first: `first drawn ${state}, ${first}`, frames: total };
    }
  }
  return { frames: total };
};

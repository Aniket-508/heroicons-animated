/**
 * Motion as markers: `motion.path` renders as `{ motionTag: "path" }`, and
 * `useAnimation()` returns controls whose `start` calls the recorder.
 */
import { state } from "./state";
import type { Controls } from "./state";

const tags = new Map<string, { motionTag: string }>();

export const motion = new Proxy(
  {},
  {
    get: (_, tag: string) => {
      let marker = tags.get(tag);
      if (!marker) {
        marker = { motionTag: tag };
        tags.set(tag, marker);
      }
      return marker;
    },
  }
) as Record<string, { motionTag: string }>;

export const useAnimation = (): Controls => {
  const controls: Controls = {
    id: `c${state.controls.length}`,
    set: () => null,
    start: (definition, options) =>
      state.onStart(controls, definition, options),
    stop: () => null,
  };
  state.controls.push(controls);
  return controls;
};

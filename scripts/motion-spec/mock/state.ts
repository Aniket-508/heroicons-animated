/**
 * Shared by the mocks and the recorder: every `useAnimation()` of the render
 * being recorded, and the hook a `start` call reports to.
 */
export interface Controls {
  id: string;
  start: (definition: unknown, options?: unknown) => Promise<void>;
  stop: () => unknown;
  set: (definition: unknown) => unknown;
}

export const state = {
  controls: [] as Controls[],
  onStart: (
    _controls: Controls,
    _definition: unknown,
    _options: unknown
  ): Promise<void> => Promise.resolve(),
};

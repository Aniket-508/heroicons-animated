/** JSX as plain objects: the recorder walks the tree a component returns. */
export { Fragment } from "./react";

export interface Element {
  type: unknown;
  props: Record<string, unknown>;
}

export const jsx = (
  type: unknown,
  props: Record<string, unknown>
): Element => ({
  props,
  type,
});

export const jsxs = jsx;

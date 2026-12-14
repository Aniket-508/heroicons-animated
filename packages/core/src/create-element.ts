import { defaultAttributes } from "./default-attributes";
import type { IconNode, SVGAttributes } from "./types";

const createSVGElement = ([tag, attrs, children]: [
  string,
  SVGAttributes,
  IconNode?,
]): SVGElement => {
  const element = document.createElementNS("http://www.w3.org/2000/svg", tag);

  for (const [name, value] of Object.entries(attrs)) {
    element.setAttribute(name, String(value));
  }

  if (children?.length) {
    for (const child of children) {
      element.append(createSVGElement(child));
    }
  }

  return element;
};

/**
 * Creates an SVG element from an icon node.
 * @param node Icon node (array of [tag, attrs] tuples).
 * @param attrs Optional attributes merged over the defaults.
 */
export const createElement = (
  node: IconNode,
  attrs: SVGAttributes = {}
): SVGElement =>
  createSVGElement(["svg", { ...defaultAttributes, ...attrs }, node]);

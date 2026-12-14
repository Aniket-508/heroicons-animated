import { createElement } from "./create-element";
import { defaultAttributes } from "./default-attributes";
import type { IconNode, SVGAttributes } from "./types";

export const toPascalCase = (name: string): string =>
  name
    .split("-")
    .map((part) => (part.length ? part[0].toUpperCase() + part.slice(1) : part))
    .join("");

interface ReplaceElementOptions {
  nameAttr: string;
  icons: Record<string, IconNode>;
  attrs: SVGAttributes;
}

/**
 * Replaces a placeholder element with its animated icon SVG.
 */
export const replaceElement = (
  element: Element,
  { nameAttr, icons, attrs }: ReplaceElementOptions
): SVGElement | undefined => {
  const name = element.getAttribute(nameAttr);
  if (name === null) return;

  const componentName = toPascalCase(name);
  const node = icons[componentName];
  if (!node) {
    console.warn(`Icon "${name}" was not found in the provided icons object.`);
    return;
  }

  const elementAttrs: SVGAttributes = {};
  for (const attr of element.attributes) {
    elementAttrs[attr.name] = attr.value;
  }

  const classNames = [
    "heroicon",
    `heroicon-${name}`,
    typeof elementAttrs.class === "string" ? elementAttrs.class : "",
    typeof attrs.class === "string" ? attrs.class : "",
  ]
    .filter(Boolean)
    .join(" ");

  const svg = createElement(node, {
    ...defaultAttributes,
    "data-heroicon": name,
    ...attrs,
    ...elementAttrs,
    class: classNames,
  });

  element.parentNode?.replaceChild(svg, element);
  return svg;
};

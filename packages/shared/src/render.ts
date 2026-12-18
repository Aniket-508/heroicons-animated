/**
 * Draws an icon from its spec: as DOM nodes in the browser, or as markup for
 * server rendering. Both give the same tree, the spec's, in its order, so a
 * player can find each animated node by walking it.
 */
import type { IconSpec, SpecNode } from "./spec";

const SVG_NS = "http://www.w3.org/2000/svg";

export interface DrawOptions {
  /** Width and height; the spec's size when left out. */
  size?: number | string;
  /** Replaces the drawing's stroke width. */
  strokeWidth?: number | string;
  /** Extra attributes on the `<svg>` (a class, an `aria-label`...). */
  attrs?: Record<string, string>;
  /**
   * Prefix for the ids the drawing needs unique (a clip path's), for
   * renderers that must give the same ids on server and client (React's
   * `useId`); a fresh one per drawing when left out.
   */
  ids?: string;
}

let drawings = 0;

/**
 * Style keys Motion reads as its own values rather than CSS; the player sets
 * them (see play.ts), so markup leaves them out.
 */
export const MOTION_STYLE_KEYS = new Set(["originX", "originY", "originZ"]);

/** A motion node's inline CSS, as React writes it: `transform-origin: …`. */
const attrsOf = (node: SpecNode) => {
  const style = node.motion?.style;
  const entries = Object.entries(style ?? {}).filter(
    ([key]) => !MOTION_STYLE_KEYS.has(key)
  );
  if (entries.length === 0) {
    return node.attrs;
  }
  const css = entries
    .map(
      ([key, value]) =>
        `${key.replaceAll(/[A-Z]/gu, (letter) => `-${letter.toLowerCase()}`)}: ${String(value)}`
    )
    .join("; ");
  return { ...node.attrs, style: css };
};

/**
 * The `<svg>`'s own attributes for these options, and the function that
 * turns `:id0:` placeholders into ids unique to this drawing.
 */
const uniqueIds = (options: DrawOptions) => {
  let prefix = options.ids;
  if (prefix === undefined) {
    drawings += 1;
    prefix = `ha${drawings}-`;
  }
  return (value: string) =>
    value.replaceAll(/:id(?<n>\d+):/gu, `${prefix}$<n>`);
};

const prepare = (spec: IconSpec, options: DrawOptions) => {
  const unique = uniqueIds(options);
  const size = String(options.size ?? spec.size);
  const root: Record<string, string> = {
    ...attrsOf(spec.svg),
    height: size,
    width: size,
    ...(options.strokeWidth === undefined
      ? {}
      : { "stroke-width": String(options.strokeWidth) }),
    ...options.attrs,
  };
  return { root, unique };
};

/** The icon as an `<svg>` element. */
export const createSvg = (
  spec: IconSpec,
  options: DrawOptions = {}
): SVGSVGElement => {
  const { root, unique } = prepare(spec, options);
  const build = (node: SpecNode, attrs: Record<string, string>): Element => {
    const element = document.createElementNS(SVG_NS, node.tag);
    for (const [name, value] of Object.entries(attrs)) {
      element.setAttribute(name, unique(value));
    }
    for (const child of node.children ?? []) {
      element.append(build(child, attrsOf(child)));
    }
    return element;
  };
  return build(spec.svg, root) as SVGSVGElement;
};

const escape = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;");

const write = (
  node: SpecNode,
  attrs: Record<string, string>,
  unique: (value: string) => string
): string => {
  const written = Object.entries(attrs)
    .map(([name, value]) => ` ${name}="${escape(unique(value))}"`)
    .join("");
  return `<${node.tag}${written}>${childMarkup(node, unique)}</${node.tag}>`;
};

const childMarkup = (node: SpecNode, unique: (value: string) => string) =>
  (node.children ?? [])
    .map((child) => write(child, attrsOf(child), unique))
    .join("");

/** The icon as `<svg>` markup. */
export const svgMarkup = (spec: IconSpec, options: DrawOptions = {}) => {
  const { root, unique } = prepare(spec, options);
  return write(spec.svg, root, unique);
};

/**
 * The markup inside the `<svg>`, for renderers that draw the `<svg>` element
 * themselves; only `ids` applies.
 */
export const innerMarkup = (
  spec: IconSpec,
  options: Pick<DrawOptions, "ids"> = {}
) => childMarkup(spec.svg, uniqueIds(options));

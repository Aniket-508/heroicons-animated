/**
 * Draws an icon from its spec: as DOM nodes in the browser, or as markup for
 * server rendering. Both give the same tree, the spec's, in its order, so a
 * player can find each animated node by walking it.
 */
import { initialValues, MOTION_STYLE_KEYS, TRANSFORM_REST } from "./initial";
import type { IconSpec, SpecNode } from "./spec";
import { dashesOf, notchOf, variantOf } from "./states";
import type { IconState } from "./states";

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

/** Motion's order: it moves, then scales, then turns. */
const TRANSFORMS = [
  "x",
  "y",
  "translateX",
  "translateY",
  "scale",
  "scaleX",
  "scaleY",
  "rotate",
];

const cssLength = (value: unknown) =>
  typeof value === "number" ? `${value}px` : String(value);

/** One transform value as CSS, in Motion's units. */
const transformOf = (key: string, value: unknown) => {
  if (key.startsWith("scale")) {
    return `${key}(${value})`;
  }
  if (key.startsWith("rotate") || key.startsWith("skew")) {
    return `${key}(${value}deg)`;
  }
  const axis = key.at(-1)?.toUpperCase();
  return `translate${axis}(${cssLength(value)})`;
};

/** The node drawn as `state` first shows it, for markup without a player. */
const inState = (
  spec: IconSpec,
  node: SpecNode,
  state: IconState
): SpecNode => {
  const values = initialValues({ node }, variantOf(state)) ?? {};
  const transform = TRANSFORMS.filter(
    (key) => values[key] !== undefined && values[key] !== TRANSFORM_REST[key]
  )
    .map((key) => transformOf(key, values[key]))
    .join(" ");
  const attrs = { ...node.attrs };
  for (const [key, value] of Object.entries(values)) {
    if (key === "d" || key === "opacity") {
      attrs[key] = String(value);
    }
  }
  const mask = notchOf(spec, node.id, state);
  if (mask) {
    attrs.mask = mask;
  }
  const dashes = dashesOf(spec, node.id, state);
  if (dashes) {
    // The dashes are fractions of the whole path.
    attrs.pathLength = "1";
  }
  const style = {
    ...node.motion?.style,
    ...(transform
      ? {
          transform,
          transformBox: "fill-box",
          transformOrigin: "50% 50%",
        }
      : {}),
    ...(dashes ? { strokeDasharray: dashes } : {}),
  };
  return {
    ...node,
    attrs,
    children: node.children?.map((child) => inState(spec, child, state)),
    motion: { ...node.motion, style },
  };
};

/** The icon as `<svg>` markup. */
export const svgMarkup = (spec: IconSpec, options: DrawOptions = {}) => {
  const { root, unique } = prepare(spec, options);
  return write(spec.svg, root, unique);
};

/**
 * The markup inside the `<svg>`, for renderers that draw the `<svg>` element
 * themselves; only `ids` applies. `state` draws an icon with states in it.
 */
export const innerMarkup = (
  spec: IconSpec,
  {
    state = "idle",
    ...options
  }: Pick<DrawOptions, "ids"> & { state?: IconState } = {}
) =>
  childMarkup(
    state === "idle" ? spec.svg : inState(spec, spec.svg, state),
    uniqueIds(options)
  );

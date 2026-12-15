/**
 * Records an icon component into its motion spec: renders it once with React
 * and Motion mocked (see ./mock), reads the drawing and every motion
 * element's props from the tree it returns, then calls `startAnimation` and
 * `stopAnimation` and records each `controls.start` they make, step by step.
 */
import { setImmediate } from "node:timers/promises";

import type {
  IconSpec,
  MotionTarget,
  MotionValue,
  NodeMotion,
  SpecNode,
  StartCall,
  Step,
} from "../../packages/shared/src/spec";
import type { Element } from "./mock/jsx-runtime";
import { resetIds } from "./mock/react";
import { state } from "./mock/state";
import type { Controls } from "./mock/state";

/** A component as the mocked `forwardRef` returns it. */
export interface Recordable {
  render: (props: Record<string, unknown>, ref: unknown) => unknown;
}

interface Handle {
  startAnimation: () => unknown;
  stopAnimation: () => unknown;
}

const MOTION_PROPS = new Set([
  "animate",
  "custom",
  "initial",
  "style",
  "transition",
  "variants",
]);

/** SVG attributes React spells in camelCase that markup keeps that way. */
const CAMEL_ATTRIBUTES = new Set([
  "viewBox",
  "preserveAspectRatio",
  "gradientUnits",
  "gradientTransform",
  "patternUnits",
  "clipPathUnits",
  "maskUnits",
]);

const attributeName = (name: string) => {
  if (name === "className") {
    return "class";
  }
  if (CAMEL_ATTRIBUTES.has(name)) {
    return name;
  }
  return name.replaceAll(/[A-Z]/gu, (letter) => `-${letter.toLowerCase()}`);
};

const isElement = (value: unknown): value is Element =>
  typeof value === "object" &&
  value !== null &&
  "type" in value &&
  "props" in value;

const motionTag = (type: unknown) =>
  typeof type === "object" && type !== null && "motionTag" in type
    ? String(type.motionTag)
    : undefined;

const isControls = (value: unknown): value is Controls =>
  state.controls.includes(value as Controls);

/** A plain copy of a Motion value; anything else (a function) is an error. */
const plain = (value: unknown, where: string): MotionValue => {
  if (
    value === null ||
    typeof value === "string" ||
    typeof value === "number" ||
    typeof value === "boolean"
  ) {
    return value;
  }
  if (Array.isArray(value)) {
    return value.map((item, index) => plain(item, `${where}[${index}]`));
  }
  if (typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [
        key,
        plain(item, `${where}.${key}`),
      ])
    );
  }
  throw new Error(`${where}: ${typeof value} is not a plain Motion value`);
};

const target = (value: unknown, where: string): MotionTarget => {
  const copy = plain(value, where);
  if (typeof copy !== "object" || copy === null || Array.isArray(copy)) {
    throw new Error(`${where}: expected a target object`);
  }
  return copy;
};

/** The tree as SpecNodes, with each motion node's element kept for lookups. */
const readTree = (root: Element) => {
  const elements = new Map<string, Element>();
  let next = 0;

  const children = (value: unknown, where: string): SpecNode[] => {
    // Whitespace between tags (a stray `{" "}`) draws nothing.
    if (
      value === null ||
      value === undefined ||
      value === false ||
      (typeof value === "string" && value.trim() === "")
    ) {
      return [];
    }
    if (Array.isArray(value)) {
      return value.flatMap((item) => children(item, where));
    }
    if (!isElement(value)) {
      throw new Error(`${where}: unexpected child ${JSON.stringify(value)}`);
    }
    if (typeof value.type === "symbol") {
      return children(value.props.children, where);
    }
    return [node(value, where)];
  };

  const node = (element: Element, where: string): SpecNode => {
    const tag = motionTag(element.type) ?? element.type;
    if (typeof tag !== "string") {
      throw new TypeError(`${where}: unexpected component in the drawing`);
    }
    const id = `n${next}`;
    next += 1;
    elements.set(id, element);
    const attrs: Record<string, string> = {};
    const motion: NodeMotion = {};
    const { custom } = element.props;
    for (const [name, value] of Object.entries(element.props)) {
      if (
        value === undefined ||
        name === "children" ||
        /^on[A-Z]/u.test(name)
      ) {
        continue;
      }
      if (!MOTION_PROPS.has(name)) {
        attrs[attributeName(name)] = String(value);
        continue;
      }
      if (!motionTag(element.type) && name !== "style") {
        throw new Error(`${where} <${tag}>: ${name} on a plain element`);
      }
      const at = `${where} <${tag}>.${name}`;
      if (name === "animate") {
        if (isControls(value)) {
          motion.controls = value.id;
        } else {
          motion.animate = plain(value, at);
        }
      } else if (name === "variants") {
        motion.variants = Object.fromEntries(
          Object.entries(value as Record<string, unknown>).map(
            ([label, variant]) => [
              label,
              target(
                typeof variant === "function" ? variant(custom) : variant,
                `${at}.${label}`
              ),
            ]
          )
        );
      } else if (name === "initial") {
        motion.initial = plain(value, at);
      } else if (name === "transition") {
        motion.transition = target(value, at);
      } else if (name === "style") {
        motion.style = target(value, at);
      }
    }
    const kids = children(element.props.children, `${where} <${tag}>`);
    return {
      attrs,
      id,
      tag,
      ...(Object.keys(motion).length > 0 ? { motion } : {}),
      ...(kids.length > 0 ? { children: kids } : {}),
    };
  };

  return { elements, node: (element: Element) => node(element, "") };
};

const findSvg = (value: unknown): Element | undefined => {
  if (Array.isArray(value)) {
    for (const item of value) {
      const found = findSvg(item);
      if (found) {
        return found;
      }
    }
    return;
  }
  if (!isElement(value)) {
    return;
  }
  if (value.type === "svg" || motionTag(value.type) === "svg") {
    return value;
  }
  return findSvg(value.props.children);
};

/**
 * Runs `play` and records its `start` calls: the calls made before anything
 * they return is awaited form one step; resolving them lets the next ones
 * through.
 */
const capture = async (
  play: () => unknown,
  call: (controls: Controls, definition: unknown, options: unknown) => StartCall
): Promise<Step[]> => {
  const steps: Step[] = [];
  let current: Step = [];
  let pending: (() => void)[] = [];
  state.onStart = (controls, definition, options) => {
    current.push(call(controls, definition, options));
    const { promise, resolve } = Promise.withResolvers<undefined>();
    pending.push(resolve);
    return promise;
  };
  const done = Promise.resolve(play());
  for (let round = 0; round < 64; round += 1) {
    // Let everything already resolved run on before reading the step; the
    // rounds are the steps, so they wait in turn.
    // oxlint-disable-next-line no-await-in-loop
    await setImmediate();
    if (current.length > 0) {
      steps.push(current);
      current = [];
    }
    if (pending.length === 0) {
      break;
    }
    const waiting = pending;
    pending = [];
    for (const resolve of waiting) {
      resolve();
    }
  }
  await done;
  return steps;
};

const render = (
  component: Recordable,
  props: Record<string, unknown>,
  ref: unknown
) => {
  state.controls = [];
  resetIds();
  const tree = component.render(props, ref);
  const svg = findSvg(tree);
  if (!svg) {
    throw new Error("no <svg> in the drawing");
  }
  return { controls: [...state.controls], svg, tree: tree as Element };
};

/** The icon's spec, and whether hovering plays what `startAnimation` does. */
export const recordIcon = async (
  name: string,
  component: Recordable,
  props: Record<string, unknown> = {}
) => {
  const ref: { current: Handle | null } = { current: null };
  const { controls, svg } = render(component, props, ref);
  const { elements, node } = readTree(svg);
  const root = node(svg);
  const handle = ref.current;
  if (!handle) {
    throw new Error(`${name}: no imperative handle`);
  }

  const bound = (used: Controls) =>
    [...elements].filter(([, element]) => element.props.animate === used);

  const toCall = (
    controlsUsed: Controls,
    definition: unknown,
    options: unknown
  ): StartCall => {
    const base = {
      controls: controlsUsed.id,
      ...(options === undefined
        ? {}
        : { transition: target(options, `${name} start() transition`) }),
    };
    if (typeof definition === "string") {
      return { ...base, label: definition };
    }
    if (typeof definition === "function") {
      return {
        ...base,
        targets: Object.fromEntries(
          bound(controlsUsed).map(([id, element]) => [
            id,
            target(definition(element.props.custom), `${name} start(${id})`),
          ])
        ),
      };
    }
    return { ...base, target: target(definition, `${name} start()`) };
  };

  const start = await capture(() => handle.startAnimation(), toCall);
  const stop = await capture(() => handle.stopAnimation(), toCall);

  // The same program through the component's own hover handlers.
  const own = render(component, props, null);
  const hover = own.tree.props as {
    onMouseEnter?: (event: unknown) => unknown;
    onMouseLeave?: (event: unknown) => unknown;
  };
  // This render's controls stand for the first render's, matched by order,
  // so a function of `custom` reads the first render's elements.
  const relabel = (
    controlsUsed: Controls,
    definition: unknown,
    options: unknown
  ) => {
    const original = controls[own.controls.indexOf(controlsUsed)];
    if (!original) {
      throw new Error(`${name}: hover used unknown controls`);
    }
    return toCall(original, definition, options);
  };
  const enter = await capture(() => hover.onMouseEnter?.({}), relabel);
  const leave = await capture(() => hover.onMouseLeave?.({}), relabel);

  const { width, height, ...attrs } = root.attrs;
  if (width !== height) {
    throw new Error(`${name}: width and height differ`);
  }
  const spec: IconSpec = {
    controls: controls.map(({ id }) => id),
    name,
    size: Number(width),
    start,
    stop,
    svg: { ...root, attrs },
  };
  const hoverMatches =
    JSON.stringify([enter, leave]) === JSON.stringify([start, stop]);
  return { hoverMatches, spec };
};

/** JSON for a spec file: `Infinity` as a string, two-space indent. */
export const toJson = (spec: IconSpec) =>
  `${JSON.stringify(
    spec,
    (_, value) => (value === Number.POSITIVE_INFINITY ? "Infinity" : value),
    2
  )}\n`;

/** A spec file read back, "Infinity" a number again. */
export const fromJson = (text: string): IconSpec =>
  JSON.parse(text, (_, value) =>
    value === "Infinity" ? Number.POSITIVE_INFINITY : value
  );

/** Recording two drawings side by side, frame by frame, and comparing them. */
import { frame } from "motion";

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

export const frames = (svgs: Element[], milliseconds: number) => {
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

const NUMBER = /-?\d+(?:\.\d+)?(?:e-?\d+)?/gu;
/** Two decimals are kept, and each may round either way. */
const ROUNDING = 0.011;

/** Whether `value` is one of `near`, or its numbers lie between theirs. */
const isAmong = (value: string, near: string[]) => {
  if (near.includes(value)) {
    return true;
  }
  const shape = value.replaceAll(NUMBER, "#");
  const alike = near
    .filter((other) => other.replaceAll(NUMBER, "#") === shape)
    .map((other) => (other.match(NUMBER) ?? []).map(Number));
  return (
    alike.length > 1 &&
    (value.match(NUMBER) ?? []).every((text, index) => {
      const around = alike.map((numbers) => numbers[index] ?? Number.NaN);
      return (
        Number(text) >= Math.min(...around) - ROUNDING &&
        Number(text) <= Math.max(...around) + ROUNDING
      );
    })
  );
};

/**
 * Where the second drawing first shows what the first doesn't, a frame either
 * way: Motion starts a variant child's animation, or the step after an
 * `await`, up to a frame apart on the two paths.
 */
export const firstDifference = (recorded: string[][][]) => {
  for (const [index, [, drawn]] of recorded.entries()) {
    for (const [node, value] of (drawn ?? []).entries()) {
      const near = [index - 1, index, index + 1].flatMap(
        (at) => recorded[at]?.[0]?.[node] ?? []
      );
      if (!isAmong(value, near)) {
        return `frame ${index}, node ${node}\n    react: ${recorded[index]?.[0]?.[node]}\n    spec:  ${value}`;
      }
    }
  }
};

/**
 * How the icons with states look and move in each one, for every package but
 * React, whose icons morph between states with Motion
 * (packages/react/src/lib/icon-state.tsx). Drawn from the icons' own paths, so
 * a change to an icon's drawing carries over.
 */
import type { IconData } from "./gen";

export const DRAWN_STATES = ["waiting", "working", "failed", "done"] as const;
export type DrawnState = (typeof DRAWN_STATES)[number];

export type StateEase = "linear" | "easeInOut" | "easeOut";

/**
 * Keyframes for any of the channels, all on the same `times` (evenly spaced
 * without). The last keyframe is the rest pose, which reduced motion shows.
 */
export interface StateMotion {
  /** Degrees. */
  rotate?: number[];
  /** Units of the 24 grid. */
  x?: number[];
  y?: number[];
  scaleX?: number[];
  scaleY?: number[];
  opacity?: number[];
  /** How much of the stroke is drawn, 0 to 1. */
  draw?: number[];
  times?: number[];
  /** Seconds. */
  duration: number;
  delay?: number;
  loop?: boolean;
  ease?: StateEase;
}

/** A motion's channels and their times, in the order native packages take them. */
export const CHANNELS = [
  "rotate",
  "x",
  "y",
  "scaleX",
  "scaleY",
  "opacity",
  "draw",
  "times",
] as const;

export interface StatePart {
  d: string;
  dashed?: boolean;
  /** Whether the drawing's notch is cut out of it. */
  notched?: boolean;
  /** The pivot of its rotation and scale. */
  origin?: [number, number];
  motion?: StateMotion;
  /** The length of its longest subpath, for a part that draws in. */
  length?: number;
}

export interface StateDrawing {
  parts: StatePart[];
  /** The whole icon's motion, around its centre. */
  motion?: StateMotion;
  /** A circle kept clear around the mark. */
  notch?: { cx: number; cy: number; r: number };
}

type Working = (parts: StatePart[]) => Omit<StateDrawing, "notch">;

interface StateSpec {
  /** The centre of the check and cross. */
  mark: [number, number];
  notch?: boolean;
  working: Working;
  /** The parts that stay beside the mark; all of them without. */
  marked?: (parts: StatePart[], state: DrawnState) => StatePart[];
  /** The parts of a waiting or working icon; all of them without. */
  unmarked?: (parts: StatePart[]) => StatePart[];
}

const PULSE: StateMotion = {
  opacity: [1, 0.45, 1],
  duration: 1.8,
  loop: true,
};
const SHAKE: StateMotion = {
  x: [0, -1.44, 1.2, -0.72, 0.48, 0],
  duration: 0.4,
};
const DRAW_IN: StateMotion = {
  draw: [0, 1],
  duration: 0.35,
  delay: 0.15,
  ease: "easeOut",
};

const check = ([cx, cy]: [number, number]): StatePart => ({
  d: `M${cx - 3} ${cy + 0.375}l2.25 2.25 3.75-5.25`,
  length: 9.64,
  motion: DRAW_IN,
});
const cross = ([cx, cy]: [number, number]): StatePart => ({
  d: `M${cx - 2.25} ${cy - 2.25}l4.5 4.5m0-4.5-4.5 4.5`,
  length: 6.37,
  motion: DRAW_IN,
});

/** The whole icon moves. */
const whole =
  (motion: StateMotion): Working =>
  (parts) => ({ motion: { loop: true, ...motion }, parts });

/** The parts `move` returns a motion for move, each on its own. */
const each =
  (move: (index: number) => Partial<StatePart> | undefined): Working =>
  (parts) => ({
    parts: parts.map((part, index) => ({ ...part, ...move(index) })),
  });

/** An arrow that leaves the way it points and comes back in from behind. */
const passing = (distance: number): Working =>
  each((index) =>
    index === 1
      ? {
          motion: {
            opacity: [1, 0, 0, 1],
            y: [0, distance, -distance, 0],
            times: [0, 0.45, 0.46, 1],
            duration: 1.1,
            loop: true,
          },
        }
      : undefined
  );

const first =
  (count: number) =>
  (parts: StatePart[]): StatePart[] =>
    parts.slice(0, count);

/** Swaps the first part's path for one with room for the mark. */
const redrawn =
  (redraw: (d: string) => string) =>
  ([part, ...rest]: StatePart[]): StatePart[] => [
    { ...part, d: redraw(part.d) },
    ...rest,
  ];

const without = (text: string) => (d: string) => {
  if (!d.includes(text)) {
    throw new Error(`"${text}" is no longer part of the path ${d}`);
  }
  return d.replace(text, "");
};

const PIN = /^M(?<x>[\d.]+) (?<y>[\d.]+)(?<axis>[HV])(?<to>[\d.]+)$/u;

/** A chip's pins stretch along their own length. */
const pulsingPins: Working = (parts) => ({
  parts: parts.map((part) => {
    const pin = part.d.match(PIN)?.groups;
    if (!pin) {
      return part;
    }
    const [x, y, to] = [pin.x, pin.y, pin.to].map(Number);
    const along = pin.axis === "H";
    return {
      ...part,
      motion: {
        [along ? "scaleX" : "scaleY"]: [1, 1.5, 1],
        opacity: [1, 0.5, 1],
        duration: 0.9,
        loop: true,
      },
      origin: along ? [(x + to) / 2, y] : [x, (y + to) / 2],
    };
  }),
});

/** Lines that write themselves again and again. */
const writing = (lengths: Record<number, number>): Working =>
  each((index) =>
    index in lengths
      ? {
          length: lengths[index],
          motion: {
            draw: [1, 0, 1],
            duration: 1.4,
            delay: (index - 1) * 0.2,
            loop: true,
          },
        }
      : undefined
  );

const SPARKLE_CENTRES: [number, number][] = [
  [9, 12],
  [18, 6],
  [16.5, 18.75],
];

const SPECS: Record<string, StateSpec> = {
  wrench: {
    mark: [18, 18],
    working: whole({ rotate: [0, -32, 0], times: [0, 0.6, 1], duration: 1.1 }),
  },
  "lock-closed": {
    mark: [12, 16.125],
    marked: ([shackle, body], state) => {
      if (state !== "done") {
        return [shackle, body];
      }
      return [
        // The shackle opens: its right leg stops short of the body.
        { d: shackle.d.replace("M16.5 10.5V", "M16.5 7.5V") },
        {
          d: "M16.5 10.5V7.5",
          motion: { opacity: [1, 0], duration: 0.2 },
        },
        body,
      ];
    },
    working: each((index) =>
      index === 0
        ? {
            motion: {
              y: [0, -1.5, 0, -1.5, 0, 0],
              times: [0, 0.15, 0.29, 0.44, 0.58, 1],
              duration: 1.2,
              loop: true,
            },
          }
        : undefined
    ),
  },
  "command-line": {
    mark: [15.25, 9.75],
    marked: first(2),
    working: each((index) =>
      index === 2
        ? {
            motion: {
              x: [0, 0, 1.5, 1.5, 3, 3, 0],
              times: [0, 0.2, 0.25, 0.5, 0.55, 0.9, 1],
              duration: 1.4,
              loop: true,
            },
          }
        : undefined
    ),
  },
  "magnifying-glass": {
    mark: [10.5, 10.5],
    working: whole({
      x: [0, 1.5, 0, -1.5, 0],
      y: [0, 1.5, 3, 1.5, 0],
      duration: 1.4,
      ease: "linear",
    }),
  },
  sparkles: {
    mark: [17.25, 18.5],
    marked: first(2),
    working: each((index) => ({
      motion: {
        opacity: [1, 0.4, 1],
        scaleX: [1, 0.7, 1],
        scaleY: [1, 0.7, 1],
        duration: 1.2,
        delay: index * 0.3,
        loop: true,
      },
      origin: SPARKLE_CENTRES[index],
    })),
  },
  "cpu-chip": {
    mark: [12, 12],
    marked: (parts) =>
      parts.map((part) => ({
        ...part,
        d: part.d.replace("M7.5 7.5H16.5V16.5H7.5V7.5Z", ""),
      })),
    working: pulsingPins,
  },
  "code-bracket": {
    mark: [12, 12],
    marked: redrawn(without("m7.5-3-4.5 16.5")),
    working: each(() => ({
      length: 17.11,
      motion: { draw: [1, 0.1, 1], duration: 1.6, loop: true },
    })),
  },
  "globe-alt": {
    mark: [17.75, 17.75],
    notch: true,
    working: whole({ rotate: [0, 360], duration: 2.4, ease: "linear" }),
  },
  "circle-stack": {
    mark: [18, 18.25],
    notch: true,
    working: whole({ scaleY: [1, 1.08, 0.96, 1], duration: 1.1 }),
  },
  "document-text": {
    mark: [12, 14.25],
    marked: first(1),
    working: writing({ 1: 7.5, 2: 3.75 }),
  },
  "chat-bubble-left-ellipsis": {
    mark: [12, 9.75],
    marked: (parts) => parts.slice(3),
    working: each((index) =>
      index < 3
        ? {
            motion: {
              opacity: [1, 0.2, 1],
              duration: 1,
              delay: index * 0.2,
              loop: true,
            },
          }
        : undefined
    ),
  },
  photo: {
    mark: [18.25, 18.25],
    notch: true,
    working: whole({
      scaleX: [1, 0.92, 1],
      scaleY: [1, 0.92, 1],
      duration: 1.2,
    }),
  },
  microphone: {
    mark: [20, 5],
    working: each((index) =>
      index === 1
        ? { motion: { y: [0, -2, 0, -1, 0], duration: 1, loop: true } }
        : undefined
    ),
  },
  clock: {
    mark: [12, 12],
    marked: redrawn((d) => d.replace("M12 6v6h4.5m4.5 0", "M21 12")),
    working: whole({ rotate: [0, 360], duration: 2, ease: "linear" }),
  },
  "cloud-arrow-up": {
    mark: [12, 13.5],
    marked: first(1),
    working: passing(-3),
  },
  "cloud-arrow-down": {
    mark: [12, 13.5],
    marked: first(1),
    working: passing(3),
  },
  "arrow-up-tray": {
    mark: [12, 10.5],
    marked: first(1),
    working: passing(-4),
  },
  "arrow-down-tray": {
    mark: [12, 10.5],
    marked: first(1),
    working: passing(4),
  },
  "paper-airplane": {
    mark: [18.25, 18.5],
    // The plane at 85%, up and to the left, leaving the corner to the mark.
    marked: redrawn(
      () =>
        "M5.457 10.5 3.136 2.956A50.804 50.804 0 0 1 18.619 10.5 50.803 50.803 0 0 1 3.137 18.044L5.456 10.5Zm0 0h6.375"
    ),
    working: whole({
      x: [0, 1.5, 0, -1, 0],
      y: [0, -1.25, 0, 1, 0],
      duration: 1.6,
    }),
  },
  envelope: {
    mark: [18.25, 18.25],
    notch: true,
    working: whole({ y: [0, -2, 0, 1, 0], duration: 1.4 }),
  },
  folder: {
    mark: [12, 15],
    working: whole({ y: [0, -2, 0], duration: 1 }),
  },
  "credit-card": {
    mark: [16.5, 14.25],
    working: writing({ 1: 6, 2: 3 }),
  },
  wifi: {
    mark: [18.5, 18.75],
    working: each((index) =>
      index > 0
        ? {
            motion: {
              opacity: [1, 0.2, 1],
              duration: 1.2,
              delay: index * 0.2,
              loop: true,
            },
          }
        : undefined
    ),
  },
  "shield-check": {
    mark: [12, 12.375],
    // Its own check would say it's done before it is.
    marked: first(1),
    unmarked: first(1),
    working: whole({
      scaleX: [1, 0.9, 1],
      scaleY: [1, 0.9, 1],
      duration: 1.1,
    }),
  },
};

export const hasStates = (name: string): boolean => Object.hasOwn(SPECS, name);

/** An icon's drawing in each state, or undefined for one without states. */
export const stateDrawings = (
  icon: IconData
): Record<DrawnState, StateDrawing> | undefined => {
  const spec = SPECS[icon.name];
  if (!spec) {
    return undefined;
  }
  const parts = icon.node.map(([tag, attrs]): StatePart => {
    if (tag !== "path" || !attrs.d) {
      throw new Error(`${icon.name}: states need every part to be a path`);
    }
    return { d: attrs.d };
  });
  const unmarked = spec.unmarked?.(parts) ?? parts;

  const marked = (
    state: "failed" | "done",
    mark: StatePart,
    motion?: StateMotion
  ): StateDrawing => ({
    parts: [
      ...(spec.marked?.(parts, state) ?? parts).map((part) => ({
        ...part,
        ...(spec.notch && { notched: true }),
      })),
      mark,
    ],
    ...(motion && { motion }),
    ...(spec.notch && {
      notch: { cx: spec.mark[0], cy: spec.mark[1], r: 5.25 },
    }),
  });

  return {
    waiting: {
      motion: PULSE,
      parts: unmarked.map((part) => ({ ...part, dashed: true })),
    },
    working: spec.working(unmarked),
    failed: marked("failed", cross(spec.mark), SHAKE),
    done: marked("done", check(spec.mark)),
  };
};

/** Every icon with states and its drawings. */
export const iconsWithStates = (icons: IconData[]) =>
  icons.flatMap((icon) => {
    const drawings = stateDrawings(icon);
    return drawings ? [{ drawings, icon }] : [];
  });

const CSS_EASE: Record<StateEase, string> = {
  easeInOut: "ease-in-out",
  easeOut: "ease-out",
  linear: "linear",
};

const timesOf = (motion: StateMotion, count: number) =>
  motion.times ?? Array.from({ length: count }, (_, i) => i / (count - 1));

/** One motion as CSS: its keyframes and the rule that plays them. */
const motionCss = (name: string, motion: StateMotion): string => {
  const {
    delay = 0,
    draw,
    duration,
    ease = "easeInOut",
    loop,
    opacity,
  } = motion;
  const { rotate, scaleX, scaleY, x, y } = motion;
  const count = Math.max(
    ...[draw, opacity, rotate, scaleX, scaleY, x, y].map(
      (values) => values?.length ?? 0
    )
  );
  const steps = timesOf(motion, count).map((time, i) => {
    const transform = [
      (x || y) && `translate(${x?.[i] ?? 0}px,${y?.[i] ?? 0}px)`,
      rotate && `rotate(${rotate[i]}deg)`,
      (scaleX || scaleY) && `scale(${scaleX?.[i] ?? 1},${scaleY?.[i] ?? 1})`,
    ].filter(Boolean);
    const declarations = [
      transform.length > 0 && `transform:${transform.join(" ")}`,
      opacity && `opacity:${opacity[i]}`,
      draw && `stroke-dashoffset:${Math.round((1 - draw[i]) * 1000) / 1000}`,
      // Undrawn, a round cap would still leave a dot.
      draw && !opacity && `opacity:${draw[i] === 0 ? 0 : 1}`,
    ].filter(Boolean);
    return `${Math.round(time * 1000) / 10}%{${declarations.join(";")}}`;
  });
  if (draw?.[0] === 0) {
    steps.splice(1, 0, "1%{opacity:1}");
  }
  const timing = [
    name,
    `${duration}s`,
    CSS_EASE[ease],
    `${delay}s`,
    loop && "infinite",
    "both",
  ].filter(Boolean);
  return `@keyframes ${name}{${steps.join("")}}.${name}{animation:${timing.join(" ")}}`;
};

/**
 * A drawing as SVG markup, for inside an icon's `<svg>`. Its motion is CSS in
 * the markup, so it plays without a script, server-rendered too.
 */
export const stateMarkup = (
  icon: string,
  state: DrawnState,
  { motion, notch, parts }: StateDrawing
): string => {
  const id = `ha-${icon}-${state}`;
  const css: string[] = [];
  if (motion) {
    css.push(motionCss(id, motion));
  }
  const shapes = parts.map((part, index) => {
    const name = `${id}-${index}`;
    const attrs = [`d="${part.d}"`];
    if (part.motion) {
      css.push(motionCss(name, part.motion));
      attrs.push(`class="${name}"`);
    }
    if (part.origin) {
      attrs.push(`style="transform-origin:${part.origin.join("px ")}px"`);
    }
    if (part.dashed) {
      attrs.push('stroke-dasharray="1.5 3"');
    }
    if (part.motion?.draw) {
      attrs.push('pathLength="1" stroke-dasharray="1"');
    }
    if (part.notched) {
      attrs.push(`mask="url(#${id}-notch)"`);
    }
    return `<path ${attrs.join(" ")}/>`;
  });

  // Without movement: the rest poses, and a fade that says it isn't over.
  const waits = state === "waiting" || state === "working";
  const pulse = `${id}-pulse`;
  css.push(
    `@media (prefers-reduced-motion:reduce){.${id},.${id} *{animation:none}${
      waits ? `.${id}{animation:${pulse} 1.8s ease-in-out infinite}` : ""
    }}`
  );
  if (waits) {
    css.push(`@keyframes ${pulse}{50%{opacity:.45}}`);
  }

  const mask = notch
    ? `<mask id="${id}-notch" maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48"><path d="M-12-12h48v48h-48z" fill="#fff" stroke="none"/><circle cx="${notch.cx}" cy="${notch.cy}" r="${notch.r}" fill="#000" stroke="none"/></mask>`
    : "";
  return `<style>${css.join("")}</style>${mask}<g class="${id}" style="transform-origin:12px 12px">${shapes.join("")}</g>`;
};

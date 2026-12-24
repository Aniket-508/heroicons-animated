/** What the thing an icon stands for is doing. */
export type IconState = "idle" | "waiting" | "working" | "failed" | "done";

/** An icon's drawing in each state but idle, as SVG markup with its motion. */
export type IconStateDrawings = Record<Exclude<IconState, "idle">, string>;

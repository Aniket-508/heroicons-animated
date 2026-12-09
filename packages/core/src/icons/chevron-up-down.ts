import type { IconAnimation, IconNode } from "../types";

export const ChevronUpDown: IconNode = [
  ["path", { "d": "M8.25 9 12 5.25 15.75 9" }],
  ["path", { "d": "M8.25 15 12 18.75 15.75 15" }],
];

export const ChevronUpDownAnimation: IconAnimation = {"prop":"translateY","keyframes":[0,-2,0],"duration":0.5};

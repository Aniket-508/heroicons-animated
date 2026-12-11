import type { IconAnimation, IconNode } from "../types";

export const ArrowRight: IconNode = [
  ["path", { "d": "M13.5 4.5 21 12m0 0-7.5 7.5" }],
  ["path", { "d": "M21 12H3" }],
];

export const ArrowRightAnimation: IconAnimation = {"prop":"translateX","keyframes":[0,-3,0],"duration":0.4};

import type { IconAnimation, IconNode } from "../types";

export const ArrowLeft: IconNode = [
  ["path", { "d": "M10.5 19.5 3 12m0 0 7.5-7.5" }],
  ["path", { "d": "M3 12h18" }],
];

export const ArrowLeftAnimation: IconAnimation = {"prop":"translateX","keyframes":[0,3,0],"duration":0.4};

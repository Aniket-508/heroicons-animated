import type { IconAnimation, IconNode } from "../types";

export const ArrowUturnUp: IconNode = [
  ["path", { "d": "M15 3v12a6 6 0 0 1-12 0v-3" }],
  ["path", { "d": "m9 9 6-6m0 0 6 6m-6-6" }],
];

export const ArrowUturnUpAnimation: IconAnimation = {"prop":"y","keyframes":[0,-1.5,0],"duration":0.45};

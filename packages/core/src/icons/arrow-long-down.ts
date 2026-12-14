import type { IconAnimation, IconNode } from "../types";

export const ArrowLongDown: IconNode = [
  ["path", { "d": "M15.75 17.25 12 21m0 0-3.75-3.75" }],
  ["path", { "d": "M12 21V3" }],
];

export const ArrowLongDownAnimation: IconAnimation = {"prop":"translateY","keyframes":[0,-3,0],"duration":0.4};

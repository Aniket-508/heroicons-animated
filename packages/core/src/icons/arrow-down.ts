import type { IconAnimation, IconNode } from "../types";

export const ArrowDown: IconNode = [
  ["path", { "d": "M19.5 13.5 12 21m0 0-7.5-7.5" }],
  ["path", { "d": "M12 21V3" }],
];

export const ArrowDownAnimation: IconAnimation = {"prop":"translateY","keyframes":[0,-3,0],"duration":0.4};

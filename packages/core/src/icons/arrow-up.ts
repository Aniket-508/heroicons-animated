import type { IconAnimation, IconNode } from "../types";

export const ArrowUp: IconNode = [
  ["path", { "d": "M4.5 10.5 12 3m0 0 7.5 7.5" }],
  ["path", { "d": "M12 3v18" }],
];

export const ArrowUpAnimation: IconAnimation = {"prop":"translateY","keyframes":[0,3,0],"duration":0.4};

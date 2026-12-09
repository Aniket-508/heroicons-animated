import type { IconAnimation, IconNode } from "../types";

export const ArrowDownOnSquare: IconNode = [
  ["path", { "d": "M9 8.25H7.5a2.25 2.25 0 0 0-2.25 2.25v9a2.25 2.25 0 0 0 2.25 2.25h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25H15" }],
  ["path", { "d": "M9 12l3 3m0 0 3-3m-3 3V2.25" }],
];

export const ArrowDownOnSquareAnimation: IconAnimation = {"prop":"translateY","keyframes":[0,-2,2,0],"duration":0.4};

import type { IconAnimation, IconNode } from "../types";

export const ArrowDownTray: IconNode = [
  ["path", { "d": "M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5" }],
  ["path", { "d": "M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" }],
];

export const ArrowDownTrayAnimation: IconAnimation = {"prop":"translateY","keyframes":[0,2,0],"duration":0.5};

import type { IconAnimation, IconNode } from "../types";

export const XMark: IconNode = [
  ["path", { "d": "M6 6l12 12" }],
  ["path", { "d": "M18 6l-12 12" }],
];

export const XMarkAnimation: IconAnimation = {"prop":"opacity","keyframes":[0,1],"duration":0.4};

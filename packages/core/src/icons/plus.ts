import type { IconAnimation, IconNode } from "../types";

export const Plus: IconNode = [
  ["path", { "d": "M5 12h14" }],
  ["path", { "d": "M12 5v14" }],
];

export const PlusAnimation: IconAnimation = {"prop":"scale","keyframes":[1,1.06,1],"duration":0.4};

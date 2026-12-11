import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "x-mark",
  node: [
    ["path", { "d": "M6 6l12 12" }],
    ["path", { "d": "M18 6l-12 12" }],
  ],
  animation: {"prop":"opacity","keyframes":[0,1],"duration":0.4},
};

/**
 * @name XMark
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const XMark = createHeroicon(__iconData);

export default XMark;

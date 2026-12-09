import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "bell-alert",
  node: [
    ["path", { "d": "M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0M3.124 7.5A8.969 8.969 0 0 1 5.292 3m13.416 0a8.969 8.969 0 0 1 2.168 4.5" }],
  ],
  animation: {"prop":"rotate","keyframes":[0,-10,10,-10,0],"duration":0.4},
};

/**
 * @name BellAlert
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const BellAlert = createHeroicon(__iconData);

export default BellAlert;

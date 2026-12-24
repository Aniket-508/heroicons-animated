import createHeroicon from "../create-heroicon";
import { states } from "../states/arrow-up-tray";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "arrow-up-tray",
  node: [
    ["path", { "d": "M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5" }],
    ["path", { "d": "M7.5 7.5L12 3m0 0 4.5 4.5M12 3v13.5" }],
  ],
  animation: {"prop":"translateY","keyframes":[0,-2,0],"duration":0.5},
  states,
};

/**
 * @name ArrowUpTray
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ArrowUpTray = createHeroicon(__iconData);

export default ArrowUpTray;

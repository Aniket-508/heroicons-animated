import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "backward",
  node: [
    ["path", { "d": "M21 16.811c0 .864-.933 1.406-1.683.977l-7.108-4.061a1.125 1.125 0 0 1 0-1.954l7.108-4.061A1.125 1.125 0 0 1 21 8.689v8.122ZM11.25 16.811c0 .864-.933 1.406-1.683.977l-7.108-4.061a1.125 1.125 0 0 1 0-1.954l7.108-4.061a1.125 1.125 0 0 1 1.683.977v8.122Z" }],
  ],
  animation: {"prop":"rotate","keyframes":[0,10,0,0],"duration":0.5},
};

/**
 * @name Backward
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const Backward = createHeroicon(__iconData);

export default Backward;

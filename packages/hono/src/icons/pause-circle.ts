import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "pause-circle",
  node: [
    ["path", { "d": "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" }],
    ["path", { "d": "M9.75 9v6" }],
    ["path", { "d": "M14.25 9v6" }],
  ],
  animation: {"prop":"y","keyframes":[0,2,0,0],"duration":0.4},
};

/**
 * @name PauseCircle
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const PauseCircle = createHeroicon(__iconData);

export default PauseCircle;

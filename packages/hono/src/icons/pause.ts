import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "pause",
  node: [
    ["path", { "d": "M15.75 5.25v13.5" }],
    ["path", { "d": "M8.25 5.25v13.5" }],
  ],
  animation: {"prop":"y","keyframes":[0,0,2,0],"duration":0.4},
};

/**
 * @name Pause
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const Pause = createHeroicon(__iconData);

export default Pause;

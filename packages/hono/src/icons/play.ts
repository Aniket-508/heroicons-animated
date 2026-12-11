import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "play",
  node: [
    ["path", { "d": "M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z" }],
  ],
  animation: {"prop":"rotate","keyframes":[0,-10,0,0],"duration":0.5},
};

/**
 * @name Play
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const Play = createHeroicon(__iconData);

export default Play;

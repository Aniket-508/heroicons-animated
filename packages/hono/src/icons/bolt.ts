import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "bolt",
  node: [
    ["path", { "d": "m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" }],
  ],
  animation: {"prop":"opacity","keyframes":[0,1],"duration":0.6},
};

/**
 * @name Bolt
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const Bolt = createHeroicon(__iconData);

export default Bolt;

import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "slash",
  node: [
    ["path", { "d": "m9 20.247 6-16.5" }],
  ],
  animation: {"prop":"opacity","keyframes":[0,1],"duration":0.6},
};

/**
 * @name Slash
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const Slash = createHeroicon(__iconData);

export default Slash;

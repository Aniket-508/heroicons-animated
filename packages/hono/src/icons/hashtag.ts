import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "hashtag",
  node: [
    ["path", { "d": "M5.25 8.25h15m-16.5 7.5h15m-1.8-13.5-3.9 19.5m-2.1-19.5-3.9 19.5" }],
  ],
  animation: {"prop":"opacity","keyframes":[0,1],"duration":0.6},
};

/**
 * @name Hashtag
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const Hashtag = createHeroicon(__iconData);

export default Hashtag;

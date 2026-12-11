import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "rss",
  node: [
    ["path", { "d": "M6 18.75a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" }],
    ["path", { "d": "M12.75 19.5v-.75a7.5 7.5 0 0 0-7.5-7.5H4.5" }],
    ["path", { "d": "M4.5 4.5h.75c7.87 0 14.25 6.38 14.25 14.25v.75" }],
  ],
  animation: {"prop":"scale","keyframes":[1,1.06,1],"duration":0.4},
};

/**
 * @name Rss
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const Rss = createHeroicon(__iconData);

export default Rss;

import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "paper-clip",
  node: [
    ["path", { "d": "m18.375 12.739-7.693 7.693a4.5 4.5 0 0 1-6.364-6.364l10.94-10.94A3 3 0 1 1 19.5 7.372L8.552 18.32m.009-.01-.01.01m5.699-9.941-7.81 7.81a1.5 1.5 0 0 0 2.112 2.13" }],
  ],
  animation: {"prop":"pathLength","keyframes":[0,1],"duration":1.2},
};

/**
 * @name PaperClip
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const PaperClip = createHeroicon(__iconData);

export default PaperClip;

import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "arrow-trending-up",
  node: [
    ["path", { "d": "M2.25 18L9 11.25L13.3064 15.5564C14.5101 13.188 16.5042 11.2022 19.1203 10.0375L21.8609 8.81726" }],
    ["path", { "d": "M21.8609 8.81726L15.9196 6.53662M21.8609 8.81726L19.5802 14.7585" }],
  ],
  animation: {"prop":"translateX","keyframes":[0,2,0],"duration":0.3},
};

/**
 * @name ArrowTrendingUp
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ArrowTrendingUp = createHeroicon(__iconData);

export default ArrowTrendingUp;

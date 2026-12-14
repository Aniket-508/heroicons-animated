import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "presentation-chart-bar",
  node: [
    ["path", { "d": "M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0 .5 1.5m-.5-1.5h-9.5m0 0-.5 1.5" }],
    ["path", { "d": "M9 11.25v1.5" }],
    ["path", { "d": "M12 9v3.75" }],
    ["path", { "d": "M15 6.75v6" }],
  ],
  animation: {"prop":"scale","keyframes":[1,1.06,1],"duration":0.4},
};

/**
 * @name PresentationChartBar
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const PresentationChartBar = createHeroicon(__iconData);

export default PresentationChartBar;

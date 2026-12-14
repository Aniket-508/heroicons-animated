import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "adjustments-vertical",
  node: [
    ["line", { "x1": "6", "x2": "6", "y1": "3.75", "y2": "13.5" }],
    ["line", { "x1": "6", "x2": "6", "y1": "16.5", "y2": "20.25" }],
    ["circle", { "cx": "6", "cy": "15", "fill": "none", "r": "1.5" }],
    ["line", { "x1": "12", "x2": "12", "y1": "3.75", "y2": "7.5" }],
    ["line", { "x1": "12", "x2": "12", "y1": "10.5", "y2": "20.25" }],
    ["circle", { "cx": "12", "cy": "9", "fill": "none", "r": "1.5" }],
    ["line", { "x1": "18", "x2": "18", "y1": "3.75", "y2": "13.5" }],
    ["line", { "x1": "18", "x2": "18", "y1": "16.5", "y2": "20.25" }],
    ["circle", { "cx": "18", "cy": "15", "fill": "none", "r": "1.5" }],
  ],
  animation: {"prop":"scale","keyframes":[1,1.06,1],"duration":0.4},
};

/**
 * @name AdjustmentsVertical
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const AdjustmentsVertical = createHeroicon(__iconData);

export default AdjustmentsVertical;

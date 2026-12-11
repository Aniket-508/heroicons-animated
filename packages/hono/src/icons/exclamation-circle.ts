import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "exclamation-circle",
  node: [
    ["path", { "d": "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" }],
    ["path", { "d": "M12 9v3.75" }],
    ["path", { "d": "M12 15.75h.008v.008H12v-.008Z" }],
  ],
  animation: {"prop":"scale","keyframes":[1,1.1,1],"duration":0.8},
};

/**
 * @name ExclamationCircle
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ExclamationCircle = createHeroicon(__iconData);

export default ExclamationCircle;

import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "exclamation-triangle",
  node: [
    ["path", { "d": "M2.697 16.126c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126Z" }],
    ["path", { "d": "M12 9v3.75" }],
    ["path", { "d": "M12 15.75h.007v.008H12v-.008Z" }],
  ],
  animation: {"prop":"scale","keyframes":[1,1.1,1],"duration":0.8},
};

/**
 * @name ExclamationTriangle
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ExclamationTriangle = createHeroicon(__iconData);

export default ExclamationTriangle;

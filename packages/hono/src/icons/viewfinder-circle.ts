import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "viewfinder-circle",
  node: [
    ["path", { "d": "M7.5 3.75H6C4.75736 3.75 3.75 4.75736 3.75 6V7.5" }],
    ["path", { "d": "M16.5 3.75H18C19.2426 3.75 20.25 4.75736 20.25 6V7.5" }],
    ["path", { "d": "M20.25 16.5V18C20.25 19.2426 19.2426 20.25 18 20.25H16.5" }],
    ["path", { "d": "M7.5 20.25H6C4.75736 20.25 3.75 19.2426 3.75 18V16.5" }],
    ["path", { "d": "M15 12C15 13.6569 13.6569 15 12 15C10.3431 15 9 13.6569 9 12C9 10.3431 10.3431 9 12 9C13.6569 9 15 10.3431 15 12Z" }],
  ],
  animation: {"prop":"scale","keyframes":[1,1.06,1],"duration":0.4},
};

/**
 * @name ViewfinderCircle
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ViewfinderCircle = createHeroicon(__iconData);

export default ViewfinderCircle;

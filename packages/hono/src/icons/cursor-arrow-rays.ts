import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "cursor-arrow-rays",
  node: [
    ["path", { "d": "M15.0423 21.6718L13.6835 16.6007M13.6835 16.6007L11.1741 18.826L11.7425 9.35623L16.9697 17.2731L13.6835 16.6007Z" }],
    ["path", { "d": "M12 2.25V4.5" }],
    ["path", { "d": "M17.8336 4.66637L16.2426 6.25736" }],
    ["path", { "d": "M20.25 10.5H18" }],
    ["path", { "d": "M7.75736 14.7426L6.16637 16.3336" }],
    ["path", { "d": "M6 10.5H3.75" }],
    ["path", { "d": "M7.75736 6.25736L6.16637 4.66637" }],
  ],
  animation: {"prop":"x","keyframes":[0,0,-3,0],"duration":1},
};

/**
 * @name CursorArrowRays
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const CursorArrowRays = createHeroicon(__iconData);

export default CursorArrowRays;

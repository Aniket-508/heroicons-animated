import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "device-tablet",
  node: [
    ["path", { "d": "M10.5 19.5H13.5M6.75 21.75H17.25C18.4926 21.75 19.5 20.7426 19.5 19.5V4.5C19.5 3.25736 18.4926 2.25 17.25 2.25H6.75C5.50736 2.25 4.5 3.25736 4.5 4.5V19.5C4.5 20.7426 5.50736 21.75 6.75 21.75Z" }],
  ],
  animation: {"prop":"rotate","keyframes":[0,-3,3,-3,3,-2,2,0],"duration":0.5},
};

/**
 * @name DeviceTablet
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const DeviceTablet = createHeroicon(__iconData);

export default DeviceTablet;

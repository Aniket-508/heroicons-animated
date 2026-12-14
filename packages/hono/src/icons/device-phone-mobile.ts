import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "device-phone-mobile",
  node: [
    ["path", { "d": "M10.5 1.5H8.25C7.00736 1.5 6 2.50736 6 3.75V20.25C6 21.4926 7.00736 22.5 8.25 22.5H15.75C16.9926 22.5 18 21.4926 18 20.25V3.75C18 2.50736 16.9926 1.5 15.75 1.5H13.5M10.5 1.5V3H13.5V1.5M10.5 1.5H13.5M10.5 20.25H13.5" }],
  ],
  animation: {"prop":"rotate","keyframes":[0,-5,5,-5,5,-3,3,0],"duration":0.5},
};

/**
 * @name DevicePhoneMobile
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const DevicePhoneMobile = createHeroicon(__iconData);

export default DevicePhoneMobile;

import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "cube-transparent",
  node: [
    ["path", { "d": "M21 7.5L18.75 6.1875M21 7.5V9.75M21 7.5L18.75 8.8125M3 7.5L5.25 6.1875M3 7.5L5.25 8.8125M3 7.5V9.75M12 12.75L14.25 11.4375M12 12.75L9.75 11.4375M12 12.75V15M12 21.75L14.25 20.4375M12 21.75V19.5M12 21.75L9.75 20.4375M9.75 3.5625L12 2.25L14.25 3.5625M21 14.25V16.5L18.75 17.8125M5.25 17.8125L3 16.5V14.25" }],
  ],
  animation: {"prop":"scale","keyframes":[1,1.06,1],"duration":0.4},
};

/**
 * @name CubeTransparent
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const CubeTransparent = createHeroicon(__iconData);

export default CubeTransparent;

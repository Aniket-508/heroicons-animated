import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "h3",
  node: [
    ["path", { "d": "M2.243 4.493v7.5m0 0v7.502m0-7.501h10.5m0-7.5v7.5m0 0v7.501" }],
    ["path", { "d": "M20.905 14.626a4.52 4.52 0 0 1 .738 3.603c-.154.695-.794 1.143-1.504 1.208a15.194 15.194 0 0 1-3.639-.104m4.405-4.707a4.52 4.52 0 0 0 .738-3.603c-.154-.696-.794-1.144-1.504-1.209a15.19 15.19 0 0 0-3.639.104m4.405 4.708H18" }],
  ],
  animation: {"prop":"scale","keyframes":[1,1.06,1],"duration":0.4},
};

/**
 * @name H3
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const H3 = createHeroicon(__iconData);

export default H3;

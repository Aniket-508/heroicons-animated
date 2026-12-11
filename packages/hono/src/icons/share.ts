import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "share",
  node: [
    ["path", { "d": "M7.21721 10.9071C7.39737 11.2307 7.5 11.6034 7.5 12C7.5 12.3966 7.39737 12.7693 7.21721 13.0929M7.21721 10.9071L16.7828 5.5929M7.21721 13.0929L16.7828 18.4071" }],
    ["circle", { "cx": "5.25", "cy": "12", "r": "2.25" }],
    ["circle", { "cx": "18.75", "cy": "4.5", "r": "2.25" }],
    ["circle", { "cx": "18.75", "cy": "19.5", "r": "2.25" }],
  ],
  animation: {"prop":"scale","keyframes":[1,1.3,1],"duration":0.4},
};

/**
 * @name Share
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const Share = createHeroicon(__iconData);

export default Share;

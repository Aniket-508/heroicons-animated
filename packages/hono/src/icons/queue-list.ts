import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "queue-list",
  node: [
    ["path", { "d": "M5.625 4.5H18.375C19.4105 4.5 20.25 5.33947 20.25 6.375C20.25 7.41053 19.4105 8.25 18.375 8.25H5.625C4.58947 8.25 3.75 7.41053 3.75 6.375C3.75 5.33947 4.58947 4.5 5.625 4.5Z" }],
    ["path", { "d": "M3.75 19.5H20.25" }],
    ["path", { "d": "M3.75 15.75H20.25" }],
    ["path", { "d": "M3.75 12H20.25" }],
  ],
  animation: {"prop":"scale","keyframes":[1,1.06,1],"duration":0.4},
};

/**
 * @name QueueList
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const QueueList = createHeroicon(__iconData);

export default QueueList;

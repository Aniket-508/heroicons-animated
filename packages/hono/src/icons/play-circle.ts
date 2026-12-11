import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "play-circle",
  node: [
    ["path", { "d": "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" }],
    ["path", { "d": "M15.91 11.672a.375.375 0 0 1 0 .656l-5.603 3.113a.375.375 0 0 1-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112Z" }],
  ],
  animation: {"prop":"rotate","keyframes":[0,-10,0,0],"duration":0.5},
};

/**
 * @name PlayCircle
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const PlayCircle = createHeroicon(__iconData);

export default PlayCircle;

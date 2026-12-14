import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "bookmark-square",
  node: [
    ["path", { "d": "M16.5 3.75V16.5L12 14.25 7.5 16.5V3.75m9 0H18A2.25 2.25 0 0 1 20.25 6v12A2.25 2.25 0 0 1 18 20.25H6A2.25 2.25 0 0 1 3.75 18V6A2.25 2.25 0 0 1 6 3.75h1.5m9 0h-9" }],
  ],
  animation: {"prop":"scale","keyframes":[1,1.06,1],"duration":0.4},
};

/**
 * @name BookmarkSquare
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const BookmarkSquare = createHeroicon(__iconData);

export default BookmarkSquare;

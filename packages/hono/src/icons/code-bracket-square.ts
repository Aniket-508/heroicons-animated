import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "code-bracket-square",
  node: [
    ["path", { "d": "M6 20.25h12A2.25 2.25 0 0 0 20.25 18V6A2.25 2.25 0 0 0 18 3.75H6A2.25 2.25 0 0 0 3.75 6v12A2.25 2.25 0 0 0 6 20.25Z" }],
    ["path", { "d": "M9.75 9.75L7.5 12l2.25 2.25" }],
    ["path", { "d": "M14.25 9.75 16.5 12l-2.25 2.25" }],
  ],
  animation: {"prop":"scale","keyframes":[1,1.06,1],"duration":0.4},
};

/**
 * @name CodeBracketSquare
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const CodeBracketSquare = createHeroicon(__iconData);

export default CodeBracketSquare;

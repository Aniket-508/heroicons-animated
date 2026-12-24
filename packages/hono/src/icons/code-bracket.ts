import createHeroicon from "../create-heroicon";
import { states } from "../states/code-bracket";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "code-bracket",
  node: [
    ["path", { "d": "M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" }],
  ],
  animation: {"prop":"opacity","keyframes":[0,1],"duration":0.6},
  states,
};

/**
 * @name CodeBracket
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const CodeBracket = createHeroicon(__iconData);

export default CodeBracket;

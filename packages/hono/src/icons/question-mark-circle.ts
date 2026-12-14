import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "question-mark-circle",
  node: [
    ["path", { "d": "M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" }],
    ["path", { "d": "M9.87891 7.51884C11.0505 6.49372 12.95 6.49372 14.1215 7.51884C15.2931 8.54397 15.2931 10.206 14.1215 11.2312C13.9176 11.4096 13.6917 11.5569 13.4513 11.6733C12.7056 12.0341 12.0002 12.6716 12.0002 13.5V14.25" }],
    ["path", { "d": "M12 17.25H12.0075V17.2575H12V17.25Z" }],
  ],
  animation: {"prop":"scale","keyframes":[1,1.1,1],"duration":0.8},
};

/**
 * @name QuestionMarkCircle
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const QuestionMarkCircle = createHeroicon(__iconData);

export default QuestionMarkCircle;

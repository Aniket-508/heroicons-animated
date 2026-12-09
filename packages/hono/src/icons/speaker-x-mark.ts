import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "speaker-x-mark",
  node: [
    ["path", { "d": "M6.75 8.25l4.72-4.72a.75.75 0 0 1 1.28.53v15.88a.75.75 0 0 1-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.009 9.009 0 0 1 2.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75Z" }],
    ["path", { "d": "M17.25 9.75L21.75 14.25" }],
    ["path", { "d": "M21.75 9.75L17.25 14.25" }],
  ],
  animation: {"prop":"opacity","keyframes":[0,1],"duration":0.4},
};

/**
 * @name SpeakerXMark
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const SpeakerXMark = createHeroicon(__iconData);

export default SpeakerXMark;

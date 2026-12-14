import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "speaker-wave",
  node: [
    ["path", { "d": "M6.75 8.25l4.72-4.72a.75.75 0 0 1 1.28.53v15.88a.75.75 0 0 1-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.009 9.009 0 0 1 2.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75Z" }],
    ["path", { "d": "M16.463 8.288a5.25 5.25 0 0 1 0 7.424" }],
    ["path", { "d": "M19.114 5.636a9 9 0 0 1 0 12.728" }],
  ],
  animation: {"prop":"scale","keyframes":[1,1.06,1],"duration":0.4},
};

/**
 * @name SpeakerWave
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const SpeakerWave = createHeroicon(__iconData);

export default SpeakerWave;

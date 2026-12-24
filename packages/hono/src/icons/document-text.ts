import createHeroicon from "../create-heroicon";
import { states } from "../states/document-text";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "document-text",
  node: [
    ["path", { "d": "M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" }],
    ["path", { "d": "M8.25 12.75h7.5" }],
    ["path", { "d": "M8.25 15.75H12" }],
  ],
  animation: {"prop":"scale","keyframes":[1,1.06,1],"duration":0.4},
  states,
};

/**
 * @name DocumentText
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const DocumentText = createHeroicon(__iconData);

export default DocumentText;

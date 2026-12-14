import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "chat-bubble-oval-left",
  node: [
    ["path", { "d": "M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 0 1-.923 1.785A5.969 5.969 0 0 0 6 21c1.282 0 2.47-.402 3.445-1.087.81.22 1.668.337 2.555.337Z" }],
  ],
  animation: {"prop":"rotate","keyframes":[0,-7,7,0],"duration":0.5},
};

/**
 * @name ChatBubbleOvalLeft
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ChatBubbleOvalLeft = createHeroicon(__iconData);

export default ChatBubbleOvalLeft;

import createHeroicon from "../create-heroicon";
import { states } from "../states/chat-bubble-left-ellipsis";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "chat-bubble-left-ellipsis",
  node: [
    ["path", { "d": "M8.625 9.75a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0" }],
    ["path", { "d": "M12.75 9.75a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0" }],
    ["path", { "d": "M16.875 9.75a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0" }],
    ["path", { "d": "M2.25 12.76c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 0 1 .778-.332 48.294 48.294 0 0 0 5.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" }],
  ],
  animation: {"prop":"opacity","keyframes":[1,0,0,1,1,0,0,1],"duration":1.5},
  states,
};

/**
 * @name ChatBubbleLeftEllipsis
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ChatBubbleLeftEllipsis = createHeroicon(__iconData);

export default ChatBubbleLeftEllipsis;

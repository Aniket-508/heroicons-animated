---
"@heroicons-animated/vue": minor
"@heroicons-animated/svelte": minor
"@heroicons-animated/solid": minor
"@heroicons-animated/angular": minor
"@heroicons-animated/preact": minor
"@heroicons-animated/astro": minor
"@heroicons-animated/hono": minor
"@heroicons-animated/core": minor
"@heroicons-animated/static": minor
"@heroicons-animated/react-native": minor
---

Add triggers and states to every package.

- `trigger` sets what plays an icon by itself. On the web, `data-heroicon-trigger` on a button, link or card has it play the icon inside, on hover and keyboard focus.
- `state` shows 24 icons, such as `wrench` and `lock-closed`, as `waiting`, `working`, `failed` or `done`. Vanilla JS has `setIconState()`, and the static package a file for each state.
- On the web, triggers no longer play for people who prefer reduced motion.
- Fix icons drawn from a list, such as `bars-3`, `calendar-days`, `list-bullet` and `document-text`, missing some of their strokes in the packages other than React, Vue, Solid and React Native.
- Fix the static `video-camera` drawing a red dot while it is still, and the Astro package failing to import on case-sensitive file systems such as Linux.

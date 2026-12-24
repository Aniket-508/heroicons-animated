# @heroicons-animated/angular

## 0.2.1

### Patch Changes

- [#23](https://github.com/Aniket-508/heroicons-animated/pull/23) [`babefd6`](https://github.com/Aniket-508/heroicons-animated/commit/babefd66050764c0580cff1a0c69c4b4545dcddf) Thanks [@Aniket-508](https://github.com/Aniket-508)! - Fix imports failing outside esbuild: webpack builds, server rendering, and test runners that load the package in Node.

  Render `state` drawings on the server too, instead of leaving them blank until the app starts.

## 0.2.0

### Minor Changes

- [#21](https://github.com/Aniket-508/heroicons-animated/pull/21) [`f1e9179`](https://github.com/Aniket-508/heroicons-animated/commit/f1e9179786b56b01c89938ae2b9da262e269fe8f) Thanks [@Aniket-508](https://github.com/Aniket-508)! - Add triggers and states to every package.

  - `trigger` sets what plays an icon by itself. On the web, `data-heroicon-trigger` on a button, link or card has it play the icon inside, on hover and keyboard focus.
  - `state` shows 24 icons, such as `wrench` and `lock-closed`, as `waiting`, `working`, `failed` or `done`. Vanilla JS has `setIconState()`, and the static package a file for each state.
  - On the web, triggers no longer play for people who prefer reduced motion.
  - Fix icons drawn from a list, such as `bars-3`, `calendar-days`, `list-bullet` and `document-text`, missing some of their strokes in the packages other than React, Vue, Solid and React Native.
  - Fix the static `video-camera` drawing a red dot while it is still, and the Astro package failing to import on case-sensitive file systems such as Linux.

### Patch Changes

- [#14](https://github.com/Aniket-508/heroicons-animated/pull/14) [`f98f982`](https://github.com/Aniket-508/heroicons-animated/commit/f98f982188f762efdab6f353c8d385f53b1708b2) Thanks [@Aniket-508](https://github.com/Aniket-508)! - Fix the package builds: Angular builds with `ngc`, Solid ships the Motion One compatibility layer its icons import (path drawing, `d` morphs and per-value transitions included), and React Native ships portable type declarations.

# @heroicons-animated/react

## 1.4.0

### Minor Changes

- [#21](https://github.com/Aniket-508/heroicons-animated/pull/21) [`f1e9179`](https://github.com/Aniket-508/heroicons-animated/commit/f1e9179786b56b01c89938ae2b9da262e269fe8f) Thanks [@Aniket-508](https://github.com/Aniket-508)! - Add triggers and states to the React icons.

  - `trigger` plays an icon on `hover` (the default), `click` or `mount`, or on `none` of them. Add `data-heroicon-trigger` to a button, link or card to have it play the icon inside, on hover and keyboard focus.
  - `state` shows 24 icons, such as `wrench`, `lock-closed` and `cloud-arrow-up`, as `waiting`, `working`, `failed` or `done`.
  - Triggers no longer play for people who prefer reduced motion.
  - `onMouseEnter` and `onMouseLeave` are now always called, not only when a ref is attached.

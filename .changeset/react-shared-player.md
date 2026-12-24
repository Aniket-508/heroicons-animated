---
"@heroicons-animated/react": minor
---

Icons are drawn as plain SVG and animated by a shared player built on Motion's `animate()`, instead of `motion/react` components: the same animations, and mounting icons takes about half the main-thread time. The `motion` peer dependency stays; `motion/react` is no longer imported.

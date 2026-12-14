---
"@heroicons-animated/angular": patch
"@heroicons-animated/solid": patch
"@heroicons-animated/react-native": patch
---

Fix the package builds: Angular builds with `ngc`, Solid ships the Motion One compatibility layer its icons import (path drawing, `d` morphs and per-value transitions included), and React Native ships portable type declarations.

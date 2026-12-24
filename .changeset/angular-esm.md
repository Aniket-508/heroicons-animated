---
"@heroicons-animated/angular": patch
---

Fix imports failing outside esbuild: webpack builds, server rendering, and test runners that load the package in Node.

Render `state` drawings on the server too, instead of leaving them blank until the app starts.

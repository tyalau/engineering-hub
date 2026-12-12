---
'@tyalau/ui': patch
---

Fix the published components failing to load in Node ESM (Vitest, SSR scripts): relative imports in `dist` now include the `.js` extension

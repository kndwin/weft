# @weft/vite

The Weft Vite plugin. It compiles recipes and themes to CSS at build time, and serves Loom at `/__weft/loom` in dev.

```ts
import { makePlugin } from "@weft/vite"
import { defineConfig } from "vite"

export default defineConfig({ plugins: [makePlugin()] })
```

Weft isn't on npm yet. Each release is published to [pkg.pr.new](https://pkg.pr.new), addressed by its commit: `https://pkg.pr.new/kndwin/weft/@weft/vite@<commit>`. [Get started](https://weft-docs.kndwin.workers.dev/guide/get-started) has the latest commit.

[Docs](https://weft-docs.kndwin.workers.dev) · [Source](https://github.com/kndwin/weft/tree/main/packages/vite) · MIT

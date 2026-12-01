# @weft/components

The Weft components as source. You don't import this package: `weft add` copies a component's recipe and wrapper from it into `src/components/ui`, and from then on you own the code.

```bash
pnpm weft add            # list the components
pnpm weft add button     # copy one in
pnpm weft add switch --platform terminal
```

Weft isn't on npm yet. Each release is published to [pkg.pr.new](https://pkg.pr.new), addressed by its commit: `https://pkg.pr.new/kndwin/weft/@weft/components@<commit>`. [Get started](https://weft-docs.kndwin.workers.dev/guide/get-started) has the latest commit.

[Docs](https://weft-docs.kndwin.workers.dev) · [Source](https://github.com/kndwin/weft/tree/main/packages/components) · MIT

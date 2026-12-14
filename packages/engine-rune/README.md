# @weft/engine-rune

The Weft Rune engine. It resolves the same recipes the web uses to Rune style props at runtime, for native desktop apps on [`@just-be/effect-rune`](https://github.com/just-be-dev/effect-rune).

```bash
pnpm add @just-be/effect-rune https://pkg.pr.new/kndwin/weft/@weft/engine-rune@<commit>
pnpm weft add button text stack --platform rune
```

```ts
import * as Recipe from "@weft/design-system/recipe"
import * as Rune from "@weft/engine-rune/rune"
import { getRuneStyles } from "@weft/engine-rune/styles"

const ButtonRuneRecipe = Recipe.makeOverride(
  ButtonBaseRecipe,
  Rune.Target
)({
  base: { root: { font: Rune.Font.UiMedium, pressScale: 0.97 } }
})

const { root } = getRuneStyles({ recipe: ButtonRuneRecipe, theme, mode: "dark", props: { tone: "primary" } })
h[root.container].style(root.style).children(h.text.style(root.style).children("Save"))
```

Each slot resolves to `style` (Rune's `Style`, colours as `#rrggbb` or `#rrggbbaa`), `container` (`row`, `col` or `box`, from `display` and `flexDirection`) and `dropped`, the properties Rune can't show (line height, letter spacing, absolute position, font families other than monospace). A Rune override can set what only Rune has: Kit `font`s, `shadow` elevations, `radius` and `fill` tokens, `pressScale`, `enter`/`exit` motion, `lines`, `truncate` and `selectable`. `Rune.Target` accepts `hover` as well as the native states.

Rune's layout tags take no press events, so `ButtonRune` from `@weft/components` is Rune's own Kit button: the tone picks its variant (`primary` is `submit`) and the recipe sets its size, not its colours.

Weft isn't on npm yet. Each release is published to [pkg.pr.new](https://pkg.pr.new), addressed by its commit: `https://pkg.pr.new/kndwin/weft/@weft/engine-rune@<commit>`. [Get started](https://weft.kndwin.dev/guide/get-started) has the latest commit.

[Docs](https://weft.kndwin.dev) · [Source](https://github.com/kndwin/weft/tree/main/packages/engine-rune) · MIT

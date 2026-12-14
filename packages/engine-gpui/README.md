# @weft/engine-gpui

The Weft GPUI engine. It resolves the same recipes the web uses to GPUI style props at runtime, for native desktop apps on [`effect-gpui`](https://github.com/utopyin/effect-gpui).

```bash
pnpm add effect-gpui https://pkg.pr.new/kndwin/weft/@weft/engine-gpui@<commit>
pnpm weft add button text stack --platform gpui
```

```ts
import * as Recipe from "@weft/design-system/recipe"
import * as Gpui from "@weft/engine-gpui/gpui"
import { getGpuiStyles } from "@weft/engine-gpui/styles"

const ButtonGpuiRecipe = Recipe.makeOverride(
  ButtonBaseRecipe,
  Gpui.Target
)({
  base: { root: { cursor_pointer: true } }
})

const { root } = getGpuiStyles({ recipe: ButtonGpuiRecipe, theme, mode: "dark", props: { tone: "primary" } })
h.button.style(root.style).on("click", "Save").children("Save")
```

Each slot resolves to `style` (effect-gpui's `Style`: snake_case keys, hex colours, `w_full`, `items_center` and the other flags), `container` (`row`, `column` or `div`, from `display` and `flexDirection`) and `dropped`, the properties GPUI can't show (letter spacing, `max-height`, per-side margins, `right`/`bottom`, alignments other than centre and stretch). A GPUI override can set any of GPUI's style flags directly, such as `shadow_lg` or `overflow_hidden`. `Gpui.Target` accepts `hover` as well as the native states.

Weft isn't on npm yet. Each release is published to [pkg.pr.new](https://pkg.pr.new), addressed by its commit: `https://pkg.pr.new/kndwin/weft/@weft/engine-gpui@<commit>`. [Get started](https://weft.kndwin.dev/guide/get-started) has the latest commit.

[Docs](https://weft.kndwin.dev) · [Source](https://github.com/kndwin/weft/tree/main/packages/engine-gpui) · MIT

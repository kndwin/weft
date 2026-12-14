# @weft/engine-swiftui

The Weft SwiftUI engine. It resolves the same recipes the web uses to SwiftUI style props at runtime, for macOS and iOS apps on [`effect-swiftui`](https://tanvesh01.github.io/effect-swiftui/).

```bash
pnpm add effect-swiftui https://pkg.pr.new/kndwin/weft/@weft/engine-swiftui@<commit>
pnpm weft add button text stack --platform swiftui
```

```ts
import * as Recipe from "@weft/design-system/recipe"
import * as SwiftUI from "@weft/engine-swiftui/swiftui"
import { getSwiftUIStyles } from "@weft/engine-swiftui/styles"

const CardSwiftUIRecipe = Recipe.makeOverride(
  CardBaseRecipe,
  SwiftUI.Target
)({
  base: { root: { textStyle: SwiftUI.TextStyle.Headline } }
})

const { root } = getSwiftUIStyles({ recipe: CardSwiftUIRecipe, theme, props: { tone: "accent" } })
h.stack
  .prop("style", { ...root.box, ...root.stack })
  .children(h.label.prop("value", "Hello").prop("style", root.label).prop("fontWeight", root.text.fontWeight))
```

SwiftUI follows the system appearance, so every colour comes out as a `{ light, dark }` pair: the theme's base vars and its `dark` mode (or `darkMode`) read at once. Each slot resolves to:

- `box`: the frame, padding (a number, or `{ top, leading, bottom, trailing }`), `fill`, `border`, `cornerRadius` and `opacity` every element takes,
- `stack`: `spacing` and an `alignment` on the container's own axis (`leading`/`trailing` in a stack, `top`/`bottom` in a row),
- `label`: `foreground` and `textStyle`, for a `label`,
- `text`: a label's props (`fontSize`, `fontWeight`, `tracking`, `lineLimit`, `textCase`, …),
- `container`: `stack`, `row` or `zStack`, from `display` and `flexDirection`,
- `dropped`: what SwiftUI can't show (shadows, `justify-content` other than start, font families other than monospace, percentages other than 100%).

effect-swiftui rejects a style key an element doesn't take, which is why the parts are kept apart. A SwiftUI override can set `textStyle`, `fontDesign`, `fixedSize`, `frameAlignment` and `layoutPriority`. `SwiftUI.Target` accepts `hover` as well as the native states.

Weft isn't on npm yet. Each release is published to [pkg.pr.new](https://pkg.pr.new), addressed by its commit: `https://pkg.pr.new/kndwin/weft/@weft/engine-swiftui@<commit>`. [Get started](https://weft.kndwin.dev/guide/get-started) has the latest commit.

[Docs](https://weft.kndwin.dev) · [Source](https://github.com/kndwin/weft/tree/main/packages/engine-swiftui) · MIT

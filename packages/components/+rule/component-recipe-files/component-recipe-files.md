# rule: component recipe files

A recipe **declares how a component looks, as data**, in three kinds of file next to the component:

| file                           | holds                                                                                    |
| :----------------------------- | :--------------------------------------------------------------------------------------- |
| `x.component.recipe.ts`        | `Recipe.make(Kit)({ base, variants, compound })`: portable styles every engine reads     |
| `x.component.recipe.web.ts`    | `Recipe.makeOverride(XBaseRecipe, Web.Target)({ … })`: what only the web can do          |
| `x.component.recipe.tui.ts`    | `Recipe.makeOverride(XBaseRecipe, Tui.Target)({ … })`: what only a terminal can do       |
| `x.component.recipe.native.ts` | `Recipe.makeOverride(XBaseRecipe, Native.Target)({ … })`: what only a native view can do |

A recipe never names an engine; an override does. `@weft/engine-html-css` compiles recipes and web
overrides to static CSS at build time, `@weft/engine-tui` resolves terminal overrides at runtime, and `@weft/engine-native` resolves native overrides at runtime.
They are data files, so `+rule/pure-files/pure-files.md` applies too.

**Recipe values are typed.** A recipe takes only portable properties, and its types reject anything
else. Keywords and numbers come from `@weft/design-system/Style` (`Style.Display.Flex`,
`Style.Length.Zero`, `Style.Opacity({ value: 0.5 })`), and lengths, colours, fonts, weights and
durations are tokens: a named key is a PascalCase member (`Tokens.Weight.Semibold`, `Tokens.Radius.Full`) and a
numbered step is called with its key (`Tokens.Spacing({ value: 3 })`, `Tokens.Accent({ value: 9 })`),
or derived from them (`TokenColor.makeAlpha({ color, percent })`). Colours are Radix-style scales, 1 to 12.

**Overrides take their target's styles, typed too.** A web override takes cursors, transitions, radii,
shadows, grid, `calc()` and media queries, each as a constructor from `@weft/engine-html-css/Web`
(`Web.Cursor.Pointer`, `Web.OutlineStyle.Solid`), never a string. Colours,
lengths, durations and shadows are still tokens. No raw `#hex`, `rgb()`, `oklch()`, `12px`, `1rem` or `150ms`, in any kind,
and no `Style.Length.Px`: a length is a token.

**Need a token that doesn't exist? Stop and ask.** Don't add one to `contract.token.ts`, and
don't hard-code a value.

The compiler checks the rest: slot names and `states` come from the kit, and every value of a
variant's Schema must be styled.

## ✅

```ts good
import * as Recipe from "@weft/design-system/Recipe"
import * as Style from "@weft/design-system/Style"
import { ButtonParts } from "./button.parts.constant.ts"
import * as Tokens from "./contract.token.ts"

export const ButtonBaseRecipe = Recipe.make(ButtonParts)({
  base: { root: { display: Style.Display.InlineFlex, background: Tokens.Accent({ value: 9 }) } }
})
```

## ✅ an override for one target

```ts good
import * as Recipe from "@weft/design-system/Recipe"
import * as Web from "@weft/engine-html-css/Web"
import { ButtonBaseRecipe } from "./button.component.recipe.ts"
import * as Tokens from "./contract.token.ts"

export const ButtonWebRecipe = Recipe.makeOverride(
  ButtonBaseRecipe,
  Web.Target
)({
  base: { root: { cursor: Web.Cursor.Pointer, borderRadius: Tokens.Radius.Control } }
})
```

## ❌ raw value → component-recipe-files/tokens-only

```ts bad
import * as Recipe from "@weft/design-system/Recipe"
import * as Web from "@weft/engine-html-css/Web"
import { ButtonBaseRecipe } from "./button.component.recipe.ts"

export const ButtonWebRecipe = Recipe.makeOverride(
  ButtonBaseRecipe,
  Web.Target
)({ base: { root: { boxShadow: "0 1px 2px #000" } } })
```

## ❌ a raw length → component-recipe-files/no-raw-length

```ts bad
import * as Recipe from "@weft/design-system/Recipe"
import * as Style from "@weft/design-system/Style"
import { ButtonParts } from "./button.parts.constant.ts"

export const ButtonBaseRecipe = Recipe.make(ButtonParts)({ base: { root: { gap: Style.Length.Px({ value: 12 }) } } })
```

## ❌ not a Recipe.make or Recipe.makeOverride export → component-recipe-files/exports

```ts bad
export const double = (n: number) => n * 2
```

## ❌ a non-@weft import → component-recipe-files/imports

```ts bad
import { readFileSync } from "node:fs"
export const source = readFileSync
```

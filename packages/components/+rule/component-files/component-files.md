# rule: library component files

A `*.component.ts` file **exports UI**, as either:

- an `Html.component({...}).make({...})`, which is stateful: a Model, messages and Commands; or
- a view function, `(h, options) => …` or `(element, options) => …`, that returns elements; or
- `Element.make(XWebRecipe)`, when the component only puts its recipe's classes on an element the
  caller passes in. That is all a layout primitive does, so `center.component.ts` is one line.

Conventions:

- A component's look lives next to it in a `*.component.recipe.ts`, with what only the web can do in
  a `*.component.recipe.web.ts`. A web component applies the web recipe with
  `getRecipeClasses({ recipe, props })` or `Element.make(XWebRecipe)`, and writes no CSS. The files stay
  apart because the web engine replaces each recipe file with generated class lookups at build time.
- A component for another engine, such as `button-tui.component.ts` or `button-native.component.ts`, reads
  that target's override, `*.component.recipe.tui.ts` or `*.component.recipe.native.ts`.
- A component exports itself. There is no registry and no barrel.
- Effects run as `Command`s from `update`, never at import time.
- Helpers that aren't UI go in a `*.pure.ts`, constants in a `*.constant.ts`, Schemas in a
  `*.schema.ts`.

## ✅ view function

```ts good
export const Badge = (h: { span: unknown }) => h.span
```

## ✅ styled element

```ts good
import * as Element from "@weft/engine-html-css/Element"
import { CenterBaseRecipe } from "./center.component.recipe.ts"

export const Center = Element.make(CenterBaseRecipe)
```

## ✅ stateful component

```ts good
import { Html } from "@effect/ui/html"
export const Counter = Html.component({ name: "Counter" })
```

## ❌ no UI → component-files/exports-ui

```ts bad
export const size = 4
```

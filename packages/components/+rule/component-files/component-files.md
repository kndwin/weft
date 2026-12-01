# rule: library component files

A `*.component.ts` (or `*.component.tsx`) file **exports UI**, as either:

- an `Html.component({...}).make({...})`, which is stateful: a Model, messages and Commands; or
- a view function, `(h, options) => …` or `(element, options) => …`, that returns elements; or
- `EffectUIStyle.make(XWebRecipe)`, when the component only puts its recipe's classes on an element the
  caller passes in. That is all a layout primitive does, so `center.component.ts` is one line.

Conventions:

- A component's look lives next to it in a `*.component.recipe.ts`, with what only the web can do in
  a `*.component.recipe.web.ts`. A web component applies the web recipe with
  `getRecipeClasses({ recipe, props })` or `EffectUIStyle.make(XWebRecipe)`, and writes no CSS. The files stay
  apart because the web engine replaces each recipe file with generated class lookups at build time.
- A component for another engine, such as `button-tui.component.ts` or `button-native.component.ts`, reads
  that target's override, `*.component.recipe.tui.ts` or `*.component.recipe.native.ts`.
- A component exports itself. There is no registry and no barrel.
- Effects run as `Command`s from `update`, never at import time.
- Helpers that aren't UI go in a `*.pure.ts`, constants in a `*.constant.ts`, Schemas in a
  `*.schema.ts`.

## React components

Every component also has a React version next to it. It shares the parts and recipe files and only
swaps the renderer.

| Renderer  | Web                                             | Terminal                                               | Native                                                       |
| --------- | ----------------------------------------------- | ------------------------------------------------------ | ------------------------------------------------------------ |
| Effect UI | `checkbox.component.ts` exports `Checkbox`      | `checkbox-tui.component.ts`, `CheckboxTui`             | `checkbox-native.component.ts`, `CheckboxNative`             |
| React     | `checkbox-react.component.tsx`, `CheckboxReact` | `checkbox-react-tui.component.tsx`, `CheckboxReactTui` | `checkbox-react-native.component.tsx`, `CheckboxReactNative` |

`weft add --renderer react` copies the React file as `checkbox.tsx` and drops the suffix from its exports, so
apps import `Checkbox`.

- A React web component wraps the matching Base UI parts (`@base-ui/react/<name>`). A one-part component
  styles its part with `ReactStyle.make(recipe)(Part)` from `@weft/engine-html-css/react-style`: the result takes the
  part's props plus the recipe's variants as typed props, and no `className`. Multi-part components put the
  web recipe's classes on each part with `getRecipeClasses` from `@weft/engine-html-css/Classes`. The
  recipes' state selectors (`[data-checked]`, `[data-active]`, …) are Base UI's own data attributes.
- It takes the Base UI root's props, minus `className` and `render`, plus Weft's options from the Effect UI
  version, renamed to React's conventions: `class` becomes `className`, content is a `ReactNode`, and
  callbacks are Base UI's (`onCheckedChange(checked)`, `onValueChange(value)`, `onOpenChange(open)`).
- When Base UI has no such part, the component holds its own state with hooks, and still only styles through
  the recipe.
- A React file imports React, Base UI, the recipe and `effect`, never `@effect/ui`.
- Its loom is `checkbox-react.loom.tsx`, made with `LoomReact.make` (see `+rule/loom-files`).

## ✅ React component with props only

```tsx good
import { Button as BaseButton } from "@base-ui/react/button"
import * as ReactStyle from "@weft/engine-html-css/react-style"
import { ButtonWebRecipe } from "./button.component.recipe.web.ts"

export const ButtonReact = ReactStyle.make(ButtonWebRecipe)(BaseButton)
```

## ✅ view function

```ts good
export const Badge = (h: { span: unknown }) => h.span
```

## ✅ styled element

```ts good
import * as EffectUIStyle from "@weft/engine-html-css/effect-ui-style"
import { CenterBaseRecipe } from "./center.component.recipe.ts"

export const Center = EffectUIStyle.make(CenterBaseRecipe)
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

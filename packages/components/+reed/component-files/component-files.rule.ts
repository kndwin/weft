import * as Rule from "@kndwin/reed/Rule"
import * as RuleDescription from "@kndwin/reed/RuleDescription"
import * as RuleExample from "@kndwin/reed/RuleExample"
import { ComponentFileKind } from "./component.rule-file-kind.ts"
import { ReactComponentFileKind } from "../react-files/component.rule-file-kind.ts"
import { ExportsUiLint } from "./exports-ui.rule-lint.ts"

export const ComponentFilesRule = Rule.make({
  id: "component-files",
  description: RuleDescription.make({
    title: "Library component files",
    category: "Weft components",
    summary:
      "A `*.component.ts` (or `*.component.tsx`) file exports UI: an `Html.component({...}).make({...})`, a view function, or `EffectUIStyle.make(XWebRecipe)`.",
    points: [
      "An `Html.component({...}).make({...})` is stateful: a Model, messages and Commands.",
      "A view function, `(h, options) => …` or `(element, options) => …`, returns elements.",
      "`EffectUIStyle.make(XWebRecipe)` is for a component that only puts its recipe's classes on an element the caller passes in. That is all a layout primitive does, so `center.component.ts` is one line.",
      "A component's look lives next to it in a `*.component.recipe.ts`, with what only the web can do in a `*.component.recipe.web.ts`. A web component applies the web recipe with `getRecipeClasses({ recipe, props })` or `EffectUIStyle.make(XWebRecipe)`, and writes no CSS. The files stay apart because the web engine replaces each recipe file with generated class lookups at build time.",
      "A component for another engine, such as `button-tui.component.ts` or `button-native.component.ts`, reads that target's override, `*.component.recipe.tui.ts` or `*.component.recipe.native.ts`.",
      "A component exports itself. There is no registry and no barrel.",
      "Effects run as `Command`s from `update`, never at import time.",
      "Helpers that aren't UI go in a `*.pure.ts`, constants in a `*.constant.ts`, Schemas in a `*.schema.ts`.",
      "Every component also has a React version next to it (`react-files`)."
    ],
    examples: [
      RuleExample.make({
        title: "view function",
        file: "packages/components/src/feature/badge/badge.component.ts",
        code: `export const Badge = (h: { span: unknown }) => h.span`
      }),
      RuleExample.make({
        title: "styled element",
        file: "packages/components/src/feature/center/center.component.ts",
        code: `
          import * as EffectUIStyle from "@weft/engine-html-css/effect-ui-style"
          import { CenterBaseRecipe } from "./center.component.recipe.ts"

          export const Center = EffectUIStyle.make(CenterBaseRecipe)
        `
      }),
      RuleExample.make({
        title: "stateful component",
        file: "packages/components/src/feature/counter/counter.component.ts",
        code: `
          import { Html } from "@effect/ui/html"
          export const Counter = Html.component({ name: "Counter" })
        `
      }),
      RuleExample.make({
        title: "no UI",
        file: "packages/components/src/feature/size/size.component.ts",
        code: `export const size = 4`,
        flags: ExportsUiLint
      })
    ]
  }),
  fileKinds: [ComponentFileKind],
  appliesTo: [ComponentFileKind, ReactComponentFileKind],
  linting: [ExportsUiLint]
})

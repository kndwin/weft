import * as Rule from "@kndwin/reed/Rule"
import * as RuleDescription from "@kndwin/reed/RuleDescription"
import * as RuleExample from "@kndwin/reed/RuleExample"
import { ReactComponentFileKind } from "./component.rule-file-kind.ts"
import { ReactLoomFileKind } from "./loom.rule-file-kind.ts"

export const ReactFilesRule = Rule.make({
  id: "react-files",
  description: RuleDescription.make({
    title: "React components",
    category: "Weft components",
    summary:
      "Every component also has a React version next to it. It shares the parts and recipe files and only swaps the renderer.",
    table: {
      head: ["Renderer", "Web", "Terminal", "Native"],
      rows: [
        [
          "Effect UI",
          "`checkbox.component.ts` exports `Checkbox`",
          "`checkbox-tui.component.ts`, `CheckboxTui`",
          "`checkbox-native.component.ts`, `CheckboxNative`"
        ],
        [
          "React",
          "`checkbox-react.component.tsx`, `CheckboxReact`",
          "`checkbox-react-tui.component.tsx`, `CheckboxReactTui`",
          "`checkbox-react-native.component.tsx`, `CheckboxReactNative`"
        ]
      ]
    },
    points: [
      "`weft add --renderer react` copies the React file as `checkbox.tsx` and drops the suffix from its exports, so apps import `Checkbox`.",
      "A React web component wraps the matching Base UI parts (`@base-ui/react/<name>`) and styles each one with `ReactStyle.make(recipe, { slot })(Part)` from `@weft/engine-html-css/react-style`: one module-level const per part, rendered in JSX. The recipes' state selectors (`[data-checked]`, `[data-active]`, …) are Base UI's own data attributes.",
      "It exposes props only: the Base UI root's props, the recipe's variants and Weft's options from the Effect UI version, renamed to React's conventions (content is a `ReactNode`, callbacks are Base UI's: `onCheckedChange(checked)`, `onValueChange(value)`, `onOpenChange(open)`). There is no `className`: a new look is a new variant in the recipe.",
      "A part whose class depends on data rather than variants (a menu item marked danger) may use `getRecipeClasses` from `@weft/engine-html-css/classes` inside the component, never a `className` prop.",
      "When Base UI has no such part, the component holds its own state with hooks, and still only styles through the recipe.",
      "A React file imports React, Base UI, the recipe and `effect`, never `@effect/ui`.",
      "Its loom is `checkbox-react.loom.tsx`, made with `LoomReact.make` (`loom-files`).",
      "`*.component.tsx` files are checked by `component-files`, and `*.loom.tsx` files by `loom-files`."
    ],
    examples: [
      RuleExample.make({
        title: "a React web component",
        file: "packages/components/src/feature/badge/badge-react.component.tsx",
        code: `
          import * as ReactStyle from "@weft/engine-html-css/react-style"
          import { BadgeWebRecipe } from "./badge.component.recipe.web.ts"

          export const BadgeReact = ReactStyle.make(BadgeWebRecipe)("span")
        `
      })
    ]
  }),
  fileKinds: [ReactComponentFileKind, ReactLoomFileKind]
})

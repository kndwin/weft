import * as Rule from "@kndwin/reed/Rule"
import * as RuleDescription from "@kndwin/reed/RuleDescription"
import * as RuleExample from "@kndwin/reed/RuleExample"
import { ComponentFileKind } from "./component.rule-file-kind.ts"
import { AppComponentLint } from "./app-component.rule-lint.ts"

export const ComponentFilesRule = Rule.make({
  id: "component-files",
  description: RuleDescription.make({
    title: "App component files",
    category: "Weft components",
    summary:
      "In an app, a `*.component.ts` file exports an `Html.component`: the app's own stateful UI, built from `@weft/components`.",
    points: [
      "Apps don't define styled primitives or view helpers for others to reuse; those belong in `@weft/components` (see its `component-files`)."
    ],
    examples: [
      RuleExample.make({
        title: "app component",
        file: "packages/loom/src/feature/loom/loom.component.ts",
        code: `
          import { Html } from "@effect/ui/html"

          export const Loom = Html.component({ name: "Loom" })
        `
      }),
      RuleExample.make({
        title: "a view function",
        file: "packages/loom/src/feature/badge/badge.component.ts",
        code: `export const Badge = (h: { span: unknown }) => h.span`,
        flags: AppComponentLint
      })
    ]
  }),
  fileKinds: [ComponentFileKind],
  appliesTo: [ComponentFileKind],
  linting: [AppComponentLint]
})

import * as Rule from "@kndwin/reed/Rule"
import * as RuleDescription from "@kndwin/reed/RuleDescription"
import * as RuleExample from "@kndwin/reed/RuleExample"
import { PrefixLint } from "./prefix.rule-lint.ts"

export const FunctionNamesRule = Rule.make({
  id: "function-names",
  description: RuleDescription.make({
    title: "Function names",
    category: "Code style",
    summary:
      "A function's name says what kind of thing it is, and the file kind it lives in decides which names are allowed. Read a call site and you know what it does without opening the file.",
    table: {
      head: ["file", "exported functions are named", "e.g."],
      rows: [
        [
          "`*.pure.ts`",
          "`get…` derives or looks up a value; `compose…` builds new data",
          "`getThemeVars`, `getRecipeClasses`, `composeRecipe`"
        ],
        [
          "`*.pure.map.ts`",
          "`mapXToY`: turns one representation into another",
          "`mapStyleRuleToCssRules`, `mapNameToInitials`"
        ],
        [
          "`*.pure.predicate.ts`",
          "`is…`, `has…`, `should…`: answers yes or no",
          "`isStyleDefinition`, `isCustomized`, `isInScope`"
        ],
        [
          "`*.make.ts`",
          "`make`, or `make…` for another constructor",
          "`Theme.make`, `Variant.makeFlag`, `Kit.makeSingle`"
        ],
        [
          "`*.build.ts`",
          "`make`, `load`, `run`, `compile`, `watch` or `scan`, for Effects",
          "`compileFile`, `loadPlugin`, `makeLayer`, `scan`"
        ],
        ["`*.component.ts`", "a PascalCase component, or `on…` for a handler", "`Button`, `HStack`, `onPressed`"],
        [
          "`*.schema.ts`",
          "every export is a Schema named `…Schema`; its type drops the suffix",
          "`PageSchema` and `type Page = typeof PageSchema.Type`"
        ],
        [
          "`*.define.ts`, `*.update.ts`, `*.view.ts`, `*.command.ts`, `*.subscription.ts`, `*.route.ts`",
          "every export, as `component-parts` lists",
          "`CopyDef`, `update`, `view`, `CopyText`, `subscriptions`, `HomeRoute`"
        ]
      ]
    },
    points: [
      "Each file kind declares its naming with `RuleFileKind.make({ exports: { functions, all, expected } })`: `functions` applies to exported functions (and calls that make one, such as `Effect.fn(…)`), `all` to every export. Types are never checked.",
      "This rule holds no list of suffixes: add a file kind anywhere and its names are checked."
    ],
    sections: [
      {
        heading: "get versus map",
        paragraphs: [
          "A mapper only converts its input (`StyleRule` → CSS text, a name → initials). A getter derives something using other data, such as tokens, themes or a lookup table. When in doubt, if the name reads naturally as `mapXToY`, it's a mapper."
        ]
      },
      {
        heading: "The naming cheatsheet",
        paragraphs: [
          "Names follow [the naming cheatsheet](https://github.com/kettanaito/naming-cheatsheet): action, then high context, then low context, with no contractions. `set`, `reset`, `remove`, `delete` and `handle` change things, so they never name a pure function."
        ]
      }
    ],
    examples: [
      RuleExample.make({
        title: "a mapper",
        file: "packages/example/src/feature/initials/initials.pure.map.ts",
        code: `
          import type { MapNameToInitialsInput } from "./initials.schema.ts"

          export const mapNameToInitials = ({ name }: MapNameToInitialsInput) => name.slice(0, 2)
        `
      }),
      RuleExample.make({
        title: "a Schema",
        file: "packages/example/src/feature/page/page.schema.ts",
        code: `
          import { Schema } from "effect"

          export const PageSchema = Schema.Struct({ id: Schema.String })
          export type Page = typeof PageSchema.Type
        `
      }),
      RuleExample.make({
        title: "a getter in a map file",
        file: "packages/example/src/feature/name/name.pure.map.ts",
        code: `
          import type { NameInput } from "./name.schema.ts"

          export const getInitials = ({ name }: NameInput) => name.slice(0, 2)
        `,
        flags: PrefixLint
      }),
      RuleExample.make({
        title: "a mapper in a predicate file",
        file: "packages/example/src/feature/scope/scope.pure.predicate.ts",
        code: `
          import type { ScopeInput } from "./scope.schema.ts"

          export const mapPathToScope = ({ path }: ScopeInput) => path.length > 0
        `,
        flags: PrefixLint
      }),
      RuleExample.make({
        title: "a helper in a make file",
        file: "packages/example/src/feature/point/point.make.ts",
        code: `
          export const make = (x: number) => ({ x })
          export const flag = () => make(0)
        `,
        flags: PrefixLint
      }),
      RuleExample.make({
        title: "a Schema without the suffix",
        file: "packages/example/src/feature/card/card.schema.ts",
        code: `
          import { Schema } from "effect"

          export const Page = Schema.Struct({ id: Schema.String })
        `,
        flags: PrefixLint
      }),
      RuleExample.make({
        title: "a definition without the Def suffix",
        file: "packages/example/src/feature/copy/copy.define.ts",
        code: `
          import { Html } from "@effect/ui/html"

          export const Copy = Html.component({ name: "Copy" })
        `,
        flags: PrefixLint
      })
    ]
  }),
  linting: [PrefixLint]
})

import * as Rule from "@kndwin/reed/Rule"
import * as RuleDescription from "@kndwin/reed/RuleDescription"
import * as RuleExample from "@kndwin/reed/RuleExample"
import { PureFileKind } from "./pure.rule-file-kind.ts"
import { PureMapFileKind } from "./pure-map.rule-file-kind.ts"
import { PurePredicateFileKind } from "./pure-predicate.rule-file-kind.ts"
import { NoAmbientLint } from "./no-ambient.rule-lint.ts"
import { NoNondeterminismLint } from "./no-nondeterminism.rule-lint.ts"
import { NoModuleStateLint } from "./no-module-state.rule-lint.ts"
import { NoTopLevelStatementsLint } from "./no-top-level-statements.rule-lint.ts"
import { NoComponentLint } from "./no-component.rule-lint.ts"
import { OnlyFunctionsLint } from "./only-functions.rule-lint.ts"
import { ObjectInputLint } from "./object-input.rule-lint.ts"
import { SchemaInputLint } from "./schema-input.rule-lint.ts"
import { ColocatedTestLint } from "./colocated-test.rule-lint.ts"

export const PureFilesRule = Rule.make({
  id: "pure-files",
  description: RuleDescription.make({
    title: "Pure files",
    category: "File kinds",
    summary:
      "A `*.pure.ts`, `*.pure.map.ts` or `*.pure.predicate.ts` file holds pure functions: importing it does nothing, and its functions give the same output for the same input.",
    table: {
      head: ["file", "holds", "names"],
      rows: [
        ["`*.pure.ts`", "getters and composers", "`get…`, `compose…`"],
        ["`*.pure.map.ts`", "mappers", "`mapXToY`"],
        ["`*.pure.predicate.ts`", "predicates", "`is…`, `has…`, `should…`"]
      ]
    },
    points: [
      "The other data kinds follow the same no-effects rule: every kind declared with `pure: true` (`*.make.ts`, `*.schema.ts`, `*.constant.ts`, `*.update.ts`, `*.view.ts`, `*.route.ts`, `*.component.recipe*.ts`, `*.token.ts` and `*.theme.ts`).",
      "A `*.pure.ts` exports functions and types only. Plain values go in a `*.constant.ts` (`constant-files`), and Schemas in a `*.schema.ts` (`schema-files`).",
      "Every pure file has a test next to it, named after it: `x.pure.map.ts` → `x.pure.map.test.ts` (`test-files`). Naming is checked by `function-names`.",
      "Allowed: exported `const` functions and types; private constants and helpers; imports of other data modules and `effect`.",
      "Not allowed: ambient effects (`window`, `document`, `navigator`, `localStorage`, `sessionStorage`, `fetch`, `console`, `process`, `globalThis`); non-determinism (`Math.random()`, `Date.now()`, `new Date()`); module state (top-level `let` or `var`); statements that run on import; `Html.component(...)`, since UI goes in a `*.component.ts`.",
      "Effects belong in a `*.component.ts` (as `Command`s run from `update`) or in `apps/*/src/main.ts`."
    ],
    sections: [
      {
        heading: "Inputs: one object, typed by a Schema",
        paragraphs: [
          'Every exported function takes one object parameter, and its type is a Schema type declared in a `*.schema.ts` (or a package\'s `…Schema` export): `export const mapCodeToHighlightTokens = ({ code, language = "ts" }: MapCodeToHighlightTokensInput) => …`.',
          "The Schema is the input's type; nothing is decoded per call. Code at a boundary can decode with it.",
          "A generic function (`<A>({ values }: { readonly values: ReadonlyArray<A> })`) can't have a Schema input, so it only needs the single object parameter.",
          "Private helpers and callbacks inside the file are exempt."
        ]
      }
    ],
    examples: [
      RuleExample.make({
        file: "packages/example/src/feature/double/double.pure.ts",
        code: `
          import type { GetDoubleInput } from "./double.schema.ts"

          const factor = 2
          export const getDouble = ({ value }: GetDoubleInput) => value * factor
          export const getFirst = <A>({ values }: { readonly values: ReadonlyArray<A> }) => values[0]
        `
      }),
      RuleExample.make({
        title: "positional parameters",
        file: "packages/example/src/feature/sum/sum.pure.ts",
        code: `
          import type { GetSumInput } from "./sum.schema.ts"

          export const getSum = (a: number, b: number) => a + b
          export const getTotal = ({ values }: GetSumInput) => values.length
        `,
        flags: ObjectInputLint
      }),
      RuleExample.make({
        title: "an inline input type",
        file: "packages/example/src/feature/double/double.pure.ts",
        code: `export const getDouble = ({ value }: { readonly value: number }) => value * 2`,
        flags: SchemaInputLint
      }),
      RuleExample.make({
        title: "exports a value",
        file: "packages/example/src/feature/sizes/sizes.pure.ts",
        code: `
          export const sizes = ["sm", "md"] as const
          export const getFirst = () => sizes[0]
        `,
        flags: OnlyFunctionsLint
      }),
      RuleExample.make({
        title: "ambient effect",
        file: "packages/example/src/feature/log/log.pure.ts",
        code: `
          import type { GetLogInput } from "./log.schema.ts"

          export const getLog = ({ text }: GetLogInput) => console.log(text)
        `,
        flags: NoAmbientLint
      }),
      RuleExample.make({
        title: "non-determinism",
        file: "packages/example/src/feature/stamp/stamp.pure.ts",
        code: `export const getStamp = () => Date.now()`,
        flags: NoNondeterminismLint
      }),
      RuleExample.make({
        title: "module state",
        file: "packages/example/src/feature/count/count.pure.ts",
        code: `
          let count = 0
          export const getNext = () => count + 1
        `,
        flags: NoModuleStateLint
      }),
      RuleExample.make({
        title: "a statement that runs on import",
        file: "packages/example/src/feature/sizes/sizes.constant.ts",
        code: `
          export const sizes = ["sm", "md"]
          sizes.push("lg")
        `,
        flags: NoTopLevelStatementsLint
      }),
      RuleExample.make({
        title: "a component",
        file: "packages/example/src/feature/card/card.pure.ts",
        code: `
          import { Html } from "@effect/ui/html"
          export const Card = Html.component({ name: "Card" })
        `,
        flags: NoComponentLint
      }),
      RuleExample.make({
        title: "tested",
        files: ["packages/example/src/feature/half/half.pure.ts", "packages/example/src/feature/half/half.pure.test.ts"]
      }),
      RuleExample.make({
        title: "no test next to it",
        files: ["packages/example/src/feature/half/half.pure.ts"],
        flags: ColocatedTestLint
      })
    ]
  }),
  fileKinds: [PureFileKind, PureMapFileKind, PurePredicateFileKind],
  linting: [
    NoAmbientLint,
    NoNondeterminismLint,
    NoModuleStateLint,
    NoTopLevelStatementsLint,
    NoComponentLint,
    OnlyFunctionsLint,
    ObjectInputLint,
    SchemaInputLint,
    ColocatedTestLint
  ]
})

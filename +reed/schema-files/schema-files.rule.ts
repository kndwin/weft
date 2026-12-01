import * as Rule from "@kndwin/reed/Rule"
import * as RuleDescription from "@kndwin/reed/RuleDescription"
import * as RuleExample from "@kndwin/reed/RuleExample"
import { SchemaFileKind } from "./schema.rule-file-kind.ts"
import { OnlySchemasLint } from "./only-schemas.rule-lint.ts"
import { ImportsLint } from "./imports.rule-lint.ts"

export const SchemaFilesRule = Rule.make({
  id: "schema-files",
  description: RuleDescription.make({
    title: "Schema files",
    category: "File kinds",
    summary:
      "A `*.schema.ts` file holds Schemas: the shapes of data, built with `Schema.*` (or `UiSchema.*` for messages). Each export is a Schema, optionally with its type next to it: `export const ToneSchema = Schema.Literals([…])`, `export type Tone = typeof ToneSchema.Type`.",
    points: [
      "Exports are Schemas, named `…Schema`, and their types, named without the suffix (`function-names`).",
      "Exports are Schemas and types only. A function goes in a `*.pure.ts`; a plain value in a `*.constant.ts`.",
      "Imports come from `effect`, `@effect/ui`, another `*.schema.ts`, or a package export of one, named `…Schema` (`@weft/design-system/theme-schema`). A schema never pulls in UI or build code.",
      "Exported functions in a `*.pure.ts` take their input as one of these Schema types (`pure-files`).",
      "It is a data module, so `pure-files` applies. It has no logic of its own, so it needs no test; the code that decodes with it is tested."
    ],
    examples: [
      RuleExample.make({
        code: `
          import { Schema } from "effect"

          export const SizeSchema = Schema.Literals(["sm", "md"]).pipe(Schema.annotate({ title: "Size" }))
          export type Size = typeof SizeSchema.Type
          export const PointSchema = Schema.Struct({ x: Schema.Number, y: Schema.Number })
        `
      }),
      RuleExample.make({
        title: "not a Schema",
        code: `
          import { Schema } from "effect"

          export const SizeSchema = Schema.Literals(["sm", "md"])
          export const sizes = ["sm", "md"] as const
        `,
        flags: OnlySchemasLint
      }),
      RuleExample.make({
        title: "a function",
        code: `
          import { Schema } from "effect"

          export const decodeSize = Schema.decodeUnknownSync(Schema.Literals(["sm", "md"]))
          export const isSmall = (s: string) => s === "sm"
        `,
        flags: OnlySchemasLint
      }),
      RuleExample.make({
        title: "imports UI",
        code: `
          import { Schema } from "effect"
          import { Button } from "./button.component.ts"

          export const PropsSchema = Schema.Struct({ label: Schema.String })
        `,
        flags: ImportsLint
      })
    ]
  }),
  fileKinds: [SchemaFileKind],
  appliesTo: [SchemaFileKind],
  linting: [OnlySchemasLint, ImportsLint]
})

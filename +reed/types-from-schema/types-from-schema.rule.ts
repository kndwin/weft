import * as Rule from "@kndwin/reed/Rule"
import * as RuleDescription from "@kndwin/reed/RuleDescription"
import * as RuleExample from "@kndwin/reed/RuleExample"
import { NoPlainShapesLint } from "./no-plain-shapes.rule-lint.ts"

export const TypesFromSchemaRule = Rule.make({
  id: "types-from-schema",
  description: RuleDescription.make({
    title: "Types from Schemas",
    category: "Code style",
    summary:
      "A data shape is declared once, as a Schema, and its type is derived from it: `export const Page = Schema.Struct({ … })`, `export type Page = typeof Page.Type`.",
    points: [
      "So in `src/` and `test/` of every package and app, outside `*.schema.ts`, there are no plain `interface X { … }` or `type X = { … }` object shapes. Declare the Schema in a `*.schema.ts` (`schema-files`) and import its type.",
      "Unions of literals are Schemas too (`Schema.Literals([...])`); the rule doesn't check them, but the code follows it."
    ],
    sections: [
      {
        heading: "Types that stay plain",
        paragraphs: [
          "Some types are not data and can't be Schemas. These stay plain types:",
          "generic types: `Style<Name, Slot, P>`, `Theme<Name, Mode>`, `Ref<K>`;",
          "types with functions or methods: `ControlOption` (`getVars: (mode) => Vars`), `Classable`;",
          "type-level helpers: computed keys, indexed access, conditional and mapped types, and instances of other generic types (`Meta<P, K>`, `Variant<any, any>`);",
          "interfaces that `extends` another type (the `Kit.Type<…>` trick that names a descriptor);",
          "recursive shapes, which are declared next to their Schema in the `*.schema.ts`.",
          "Tests (`*.test.ts`, `*.test-d.ts`) and declaration files (`*.d.ts`) are exempt."
        ]
      }
    ],
    examples: [
      RuleExample.make({
        file: "packages/example/src/feature/page/page.component.ts",
        code: `
          import type { Html } from "@effect/ui/html"
          import type { Page } from "./page.schema.ts"

          export interface Embeddable {
            readonly render: <Msg>(h: Html.H<Msg>) => unknown
          }
          export interface Box<A> {
            readonly value: A
          }
          export const PageView = (page: Page) => page.id
        `
      }),
      RuleExample.make({
        title: "a plain data shape",
        file: "packages/example/src/feature/page/page.constant.ts",
        code: `
          export interface Page {
            readonly id: string
            readonly title: string
          }
          export const home: Page = { id: "home", title: "Home" }
        `,
        flags: NoPlainShapesLint
      })
    ]
  }),
  linting: [NoPlainShapesLint]
})

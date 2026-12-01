import * as Rule from "@kndwin/reed/Rule"
import * as RuleDescription from "@kndwin/reed/RuleDescription"
import * as RuleExample from "@kndwin/reed/RuleExample"
import { MakeFileKind } from "./make.rule-file-kind.ts"
import { ExportsMakeLint } from "./exports-make.rule-lint.ts"

export const MakeFilesRule = Rule.make({
  id: "make-files",
  description: RuleDescription.make({
    title: "Make files",
    category: "File kinds",
    summary:
      "A `*.make.ts` file is a module's interface: it exports a `make` constructor, plus the types and companion constructors that go with it.",
    points: [
      'Callers import it as a namespace: `import * as TokenColor from "@weft/design-system/token-color"`, then `TokenColor.make("color", ["accent"])`.',
      "It must export `const make`.",
      "It is a data module, so `pure-files` applies: no effects at import or call time.",
      "File names are kebab-case and say what they make: `tokens/token-color.make.ts`, `theme/theme.make.ts`."
    ],
    examples: [
      RuleExample.make({
        code: `
          export interface Point {
            readonly x: number
            readonly y: number
          }
          export const make = (x: number, y: number): Point => ({ x, y })
        `
      }),
      RuleExample.make({
        title: "no make",
        code: `export const point = (x: number, y: number) => ({ x, y })`,
        flags: ExportsMakeLint
      })
    ]
  }),
  fileKinds: [MakeFileKind],
  appliesTo: [MakeFileKind],
  linting: [ExportsMakeLint]
})

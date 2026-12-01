import * as Rule from "@kndwin/reed/Rule"
import * as RuleDescription from "@kndwin/reed/RuleDescription"
import * as RuleExample from "@kndwin/reed/RuleExample"
import { TokenFileKind } from "./token.rule-file-kind.ts"
import { ExportsLint } from "./exports.rule-lint.ts"
import { ImportsLint } from "./imports.rule-lint.ts"

export const TokenFilesRule = Rule.make({
  id: "token-files",
  description: RuleDescription.make({
    title: "Token files",
    category: "Weft components",
    summary:
      "A `*.token.ts` file is the contract: token names and kinds, no values. Themes supply the values, and `Theme.make` doesn't compile unless a theme fills in every key.",
    points: [
      'Each export is a group made by a kind module: `TokenColor.make("color", ["surface", …])`, `TokenLength`, `TokenFont`, `TokenWeight`, `TokenShadow`, `TokenDuration`.',
      "One object gathers the groups: `export const Tokens = { Colors, Spacing, … }`.",
      "It is a data file (`pure-files`) and imports only `@weft/*`.",
      "🔒 This file is locked. Adding, renaming or removing a token changes every theme and every component, so ask before you change it."
    ],
    examples: [
      RuleExample.make({
        file: "packages/components/src/platform/token/contract.token.ts",
        code: `
          import * as TokenColor from "@weft/design-system/token-color"

          export const Colors = TokenColor.make("color", ["surface", "accent"])
          export const Tokens = { Colors }
        `
      }),
      RuleExample.make({
        title: "a value in the contract",
        file: "packages/components/src/platform/token/contract.token.ts",
        code: `export const accent = "#7c5cff"`,
        flags: ExportsLint
      }),
      RuleExample.make({
        title: "a non-@weft import",
        file: "packages/components/src/platform/token/contract.token.ts",
        code: `
          import { Schema } from "effect"
          export const Tokens = { Schema }
        `,
        flags: ImportsLint
      })
    ]
  }),
  fileKinds: [TokenFileKind],
  appliesTo: [TokenFileKind],
  linting: [ExportsLint, ImportsLint]
})

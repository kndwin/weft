import * as Rule from "@kndwin/reed/Rule"
import * as RuleDescription from "@kndwin/reed/RuleDescription"
import * as RuleExample from "@kndwin/reed/RuleExample"
import { ThemeFileKind } from "./theme.rule-file-kind.ts"
import { ExportsLint } from "./exports.rule-lint.ts"
import { ImportsLint } from "./imports.rule-lint.ts"

export const ThemeFilesRule = Rule.make({
  id: "theme-files",
  description: RuleDescription.make({
    title: "Theme files",
    category: "Weft components",
    summary:
      "A `*.theme.ts` file fills in the token contract. Its only export is `Theme.make(Tokens, { name, layer, modes })`.",
    points: [
      "Each token group in the contract is an Effect `Context` key, so a theme provides values the way an app provides services: `Layer.succeed(Tokens.Colors, { … })`, one per group, merged with `Layer.mergeAll`.",
      "`layer` provides every group. Like any `Layer` requirement, a missing group doesn't compile, and `Layer.succeed` checks every key of the group.",
      "`modes` (e.g. `dark`) are layers too. A mode provides only the groups it changes, and only the values that differ from the base are written.",
      'Each value is decoded by its kind\'s Schema at build time. A bad value fails the build with the theme, mode and path, e.g. `Theme "astryx" (dark): Colors.accent: expected #hex…`.',
      'The build writes `[data-theme="<name>"]` and `[data-theme="<name>"][data-mode="<mode>"]`. With `default: true` it also writes `:root`.',
      "It is a data file (`pure-files`) and imports only `@weft/*` and `effect`.",
      "A theme package is a single `*.theme.ts` at the root of `src/`, so `reed.config.ts` allows `src/*.theme.ts` beside `feature/` and `platform/`."
    ],
    examples: [
      RuleExample.make({
        file: "packages/themes/brand/src/brand.theme.ts",
        code: `
          import { Tokens } from "@weft/components/tokens"
          import * as Theme from "@weft/design-system/Theme"
          import { Layer } from "effect"

          export const brand = Theme.make(Tokens, { name: "brand", layer: Layer.empty as never })
        `
      }),
      RuleExample.make({
        title: "a loose value",
        file: "packages/themes/brand/src/brand.theme.ts",
        code: `export const accent = "#7c5cff"`,
        flags: ExportsLint
      }),
      RuleExample.make({
        title: "a non-@weft import",
        file: "packages/themes/brand/src/brand.theme.ts",
        code: `
          import { readFileSync } from "node:fs"
          export const brand = readFileSync
        `,
        flags: ImportsLint
      })
    ]
  }),
  fileKinds: [ThemeFileKind],
  appliesTo: [ThemeFileKind],
  linting: [ExportsLint, ImportsLint]
})

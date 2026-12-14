import * as Rule from "@kndwin/reed/Rule"
import * as RuleDescription from "@kndwin/reed/RuleDescription"
import * as RuleExample from "@kndwin/reed/RuleExample"
import { ComponentRecipeFileKind } from "./component-recipe.rule-file-kind.ts"
import { ComponentRecipeWebFileKind } from "./component-recipe-web.rule-file-kind.ts"
import { ComponentRecipeTuiFileKind } from "./component-recipe-tui.rule-file-kind.ts"
import { ComponentRecipeNativeFileKind } from "./component-recipe-native.rule-file-kind.ts"
import { ComponentRecipeRuneFileKind } from "./component-recipe-rune.rule-file-kind.ts"
import { ComponentRecipeGpuiFileKind } from "./component-recipe-gpui.rule-file-kind.ts"
import { ComponentRecipeSwiftUIFileKind } from "./component-recipe-swiftui.rule-file-kind.ts"
import { TokensOnlyLint } from "./tokens-only.rule-lint.ts"
import { NoRawLengthLint } from "./no-raw-length.rule-lint.ts"
import { ExportsLint } from "./exports.rule-lint.ts"
import { ImportsLint } from "./imports.rule-lint.ts"

const kinds = [
  ComponentRecipeFileKind,
  ComponentRecipeWebFileKind,
  ComponentRecipeTuiFileKind,
  ComponentRecipeNativeFileKind,
  ComponentRecipeRuneFileKind,
  ComponentRecipeGpuiFileKind,
  ComponentRecipeSwiftUIFileKind
]

export const ComponentRecipeFilesRule = Rule.make({
  id: "component-recipe-files",
  description: RuleDescription.make({
    title: "Component recipe files",
    category: "Weft components",
    summary:
      "A recipe declares how a component looks, as data, in a portable file and one override per target, next to the component.",
    table: {
      head: ["file", "holds"],
      rows: [
        [
          "`x.component.recipe.ts`",
          "`Recipe.make(Kit)({ base, variants, compound })`: portable styles every engine reads"
        ],
        [
          "`x.component.recipe.web.ts`",
          "`Recipe.makeOverride(XBaseRecipe, Web.Target)({ … })`: what only the web can do"
        ],
        [
          "`x.component.recipe.tui.ts`",
          "`Recipe.makeOverride(XBaseRecipe, Tui.Target)({ … })`: what only a terminal can do"
        ],
        [
          "`x.component.recipe.native.ts`",
          "`Recipe.makeOverride(XBaseRecipe, Native.Target)({ … })`: what only a native view can do"
        ],
        [
          "`x.component.recipe.rune.ts`, `.gpui.ts`, `.swiftui.ts`",
          "`Recipe.makeOverride(XBaseRecipe, Rune.Target)({ … })` and the like: what only that desktop renderer can do"
        ]
      ]
    },
    points: [
      "A recipe never names an engine; an override does. `@weft/engine-html-css` compiles recipes and web overrides to static CSS at build time, `@weft/engine-tui` resolves terminal overrides at runtime, `@weft/engine-native` resolves native overrides at runtime, and `@weft/engine-rune`, `@weft/engine-gpui` and `@weft/engine-swiftui` resolve desktop overrides at runtime.",
      "They are data files, so `pure-files` applies too.",
      "The compiler checks the rest: slot names and `states` come from the kit, and every value of a variant's Schema must be styled."
    ],
    sections: [
      {
        heading: "Recipe values are typed",
        paragraphs: [
          "A recipe takes only portable properties, and its types reject anything else. Keywords and numbers come from `@weft/design-system/style` (`Style.Display.Flex`, `Style.Length.Zero`, `Style.Opacity({ value: 0.5 })`), and lengths, colours, fonts, weights and durations are tokens: a named key is a PascalCase member (`Tokens.Weight.Semibold`, `Tokens.Radius.Full`) and a numbered step is called with its key (`Tokens.Spacing({ value: 3 })`, `Tokens.Accent({ value: 9 })`), or derived from them (`TokenColor.makeAlpha({ color, percent })`). Colours are Radix-style scales, 1 to 12."
        ]
      },
      {
        heading: "Overrides take their target's styles, typed too",
        paragraphs: [
          "A web override takes cursors, transitions, radii, shadows, grid, `calc()` and media queries, each as a constructor from `@weft/engine-html-css/web` (`Web.Cursor.Pointer`, `Web.OutlineStyle.Solid`), never a string. Colours, lengths, durations and shadows are still tokens. No raw `#hex`, `rgb()`, `oklch()`, `12px`, `1rem` or `150ms`, in any kind, and no `Style.Length.Px`: a length is a token."
        ]
      },
      {
        heading: "Need a token that doesn't exist? Stop and ask.",
        paragraphs: ["Don't add one to `contract.token.ts`, and don't hard-code a value."]
      }
    ],
    examples: [
      RuleExample.make({
        file: "packages/components/src/feature/button/button.component.recipe.ts",
        code: `
          import * as Recipe from "@weft/design-system/recipe"
          import * as Style from "@weft/design-system/style"
          import { ButtonParts } from "./button.parts.constant.ts"
          import * as Tokens from "./contract.token.ts"

          export const ButtonBaseRecipe = Recipe.make(ButtonParts)({
            base: { root: { display: Style.Display.InlineFlex, background: Tokens.Accent({ value: 9 }) } }
          })
        `
      }),
      RuleExample.make({
        title: "an override for one target",
        file: "packages/components/src/feature/button/button.component.recipe.web.ts",
        code: `
          import * as Recipe from "@weft/design-system/recipe"
          import * as Web from "@weft/engine-html-css/web"
          import { ButtonBaseRecipe } from "./button.component.recipe.ts"
          import * as Tokens from "./contract.token.ts"

          export const ButtonWebRecipe = Recipe.makeOverride(
            ButtonBaseRecipe,
            Web.Target
          )({
            base: { root: { cursor: Web.Cursor.Pointer, borderRadius: Tokens.Radius.Control } }
          })
        `
      }),
      RuleExample.make({
        title: "raw value",
        file: "packages/components/src/feature/button/button.component.recipe.web.ts",
        code: `
          import * as Recipe from "@weft/design-system/recipe"
          import * as Web from "@weft/engine-html-css/web"
          import { ButtonBaseRecipe } from "./button.component.recipe.ts"

          export const ButtonWebRecipe = Recipe.makeOverride(
            ButtonBaseRecipe,
            Web.Target
          )({ base: { root: { boxShadow: "0 1px 2px #000" } } })
        `,
        flags: TokensOnlyLint
      }),
      RuleExample.make({
        title: "a raw length",
        file: "packages/components/src/feature/button/button.component.recipe.ts",
        code: `
          import * as Recipe from "@weft/design-system/recipe"
          import * as Style from "@weft/design-system/style"
          import { ButtonParts } from "./button.parts.constant.ts"

          export const ButtonBaseRecipe = Recipe.make(ButtonParts)({ base: { root: { gap: Style.Length.Px({ value: 12 }) } } })
        `,
        flags: NoRawLengthLint
      }),
      RuleExample.make({
        title: "not a Recipe.make or Recipe.makeOverride export",
        file: "packages/components/src/feature/button/button.component.recipe.ts",
        code: `export const double = (n: number) => n * 2`,
        flags: ExportsLint
      }),
      RuleExample.make({
        title: "a non-@weft import",
        file: "packages/components/src/feature/button/button.component.recipe.ts",
        code: `
          import { readFileSync } from "node:fs"
          export const source = readFileSync
        `,
        flags: ImportsLint
      })
    ]
  }),
  fileKinds: kinds,
  appliesTo: kinds,
  linting: [TokensOnlyLint, NoRawLengthLint, ExportsLint, ImportsLint]
})

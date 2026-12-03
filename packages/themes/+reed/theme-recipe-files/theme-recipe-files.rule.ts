import * as Rule from "@kndwin/reed/Rule"
import * as RuleDescription from "@kndwin/reed/RuleDescription"
import * as RuleExample from "@kndwin/reed/RuleExample"
import { ThemeRecipeWebFileKind } from "./component-recipe-web.rule-file-kind.ts"
import { ThemeRecipeTuiFileKind } from "./component-recipe-tui.rule-file-kind.ts"
import { ThemeRecipeNativeFileKind } from "./component-recipe-native.rule-file-kind.ts"
import { ExportsLint } from "./exports.rule-lint.ts"
import { ImportsLint } from "./imports.rule-lint.ts"

const kinds = [ThemeRecipeWebFileKind, ThemeRecipeTuiFileKind, ThemeRecipeNativeFileKind]

export const ThemeRecipeFilesRule = Rule.make({
  id: "theme-recipe-files",
  description: RuleDescription.make({
    title: "Theme recipe files",
    category: "Weft components",
    summary:
      "A theme can replace a component's recipe for one engine. The replacement lives in `platform/<component>/` and the theme ships it in `Theme.make({ recipes })`.",
    table: {
      head: ["file", "holds"],
      rows: [
        ["`x.component.recipe.web.ts`", "`Recipe.makeForTheme(XWebRecipe, theme, Web.Target)({ … })`"],
        ["`x.component.recipe.tui.ts`", "`Recipe.makeForTheme(XTuiRecipe, theme, Tui.Target)({ … })`"],
        ["`x.component.recipe.native.ts`", "`Recipe.makeForTheme(XNativeRecipe, theme, Native.Target)({ … })`"]
      ]
    },
    points: [
      "A replacement keeps the component's kit, slots and variants, and styles all of them from scratch: nothing from the base is merged in.",
      "On the web its CSS is scoped to `[data-theme]`; the terminal and native engines swap it in when that theme is active.",
      "They are data files, so `pure-files` applies too, and they import only `@weft/*` and `effect`."
    ],
    examples: [
      RuleExample.make({
        file: "packages/themes/brand/src/platform/button/button.component.recipe.web.ts",
        code: `
          import * as Recipe from "@weft/design-system/recipe"
          import * as Web from "@weft/engine-html-css/web"
          import { ButtonWebRecipe as ButtonBase } from "@weft/components/button-web-recipe"

          export const ButtonWebRecipe = Recipe.makeForTheme(ButtonBase, "brand", Web.Target)({})
        `
      }),
      RuleExample.make({
        title: "a loose value",
        file: "packages/themes/brand/src/platform/button/button.component.recipe.web.ts",
        code: `export const radius = 8`,
        flags: ExportsLint
      }),
      RuleExample.make({
        title: "a non-@weft import",
        file: "packages/themes/brand/src/platform/button/button.component.recipe.tui.ts",
        code: `
          import { join } from "node:path"
          import * as Recipe from "@weft/design-system/recipe"
          import * as Tui from "@weft/engine-tui/tui"

          export const ButtonTuiRecipe = Recipe.makeForTheme(join as never, "brand", Tui.Target)({})
        `,
        flags: ImportsLint
      })
    ]
  }),
  fileKinds: kinds,
  appliesTo: kinds,
  linting: [ExportsLint, ImportsLint]
})

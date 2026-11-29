import * as Recipe from "@weft/design-system/Recipe"
import * as Tui from "@weft/engine-tui/Tui"
import * as Tokens from "../../platform/token/contract.token.ts"
import { SeparatorBaseRecipe } from "./separator.component.recipe.ts"

export const SeparatorTuiRecipe = Recipe.makeOverride(
  SeparatorBaseRecipe,
  Tui.Target
)({
  base: { root: { color: Tokens.Gray({ value: 12 }) } },
  variants: {
    orientation: {
      horizontal: { root: { width: Tokens.Size.Field } },
      vertical: { root: { marginInline: Tokens.Spacing({ value: 2 }) } }
    }
  }
})

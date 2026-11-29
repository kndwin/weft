import * as Recipe from "@weft/design-system/Recipe"
import * as Tui from "@weft/engine-tui/Tui"
import * as Tokens from "../../platform/token/contract.token.ts"
import { ProgressBaseRecipe } from "./progress.component.recipe.ts"

export const ProgressTuiRecipe = Recipe.makeOverride(
  ProgressBaseRecipe,
  Tui.Target
)({
  base: {
    label: { attributes: [Tui.Attribute.Bold] },
    track: { background: Tokens.Gray({ value: 6 }) }
  }
})

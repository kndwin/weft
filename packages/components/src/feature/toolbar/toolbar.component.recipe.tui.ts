import * as Recipe from "@weft/design-system/Recipe"
import * as Tui from "@weft/engine-tui/Tui"
import * as Tokens from "../../platform/token/contract.token.ts"
import { ToolbarBaseRecipe } from "./toolbar.component.recipe.ts"

export const ToolbarTuiRecipe = Recipe.makeOverride(
  ToolbarBaseRecipe,
  Tui.Target
)({
  base: {
    root: { border: Tui.Border.Rounded, paddingInline: Tokens.Spacing({ value: 2 }) }
  }
})

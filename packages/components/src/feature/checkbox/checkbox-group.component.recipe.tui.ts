import * as Recipe from "@weft/design-system/Recipe"
import * as Tui from "@weft/engine-tui/Tui"
import * as Tokens from "../../platform/token/contract.token.ts"
import { CheckboxGroupBaseRecipe } from "./checkbox-group.component.recipe.ts"

export const CheckboxGroupTuiRecipe = Recipe.makeOverride(
  CheckboxGroupBaseRecipe,
  Tui.Target
)({
  base: {
    root: { gap: Tokens.Spacing({ value: 1 }) },
    items: { gap: Tokens.Spacing({ value: 1 }), paddingLeft: Tokens.Spacing({ value: 4 }) }
  }
})

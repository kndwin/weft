import * as Recipe from "@weft/design-system/recipe"
import * as Tui from "@weft/engine-tui/tui"
import * as Tokens from "../../platform/token/contract.token.ts"
import { CheckboxBaseRecipe } from "./checkbox.component.recipe.ts"

export const CheckboxTuiRecipe = Recipe.makeOverride(
  CheckboxBaseRecipe,
  Tui.Target
)({
  base: {
    root: { states: { focusVisible: { attributes: [Tui.Attribute.Bold, Tui.Attribute.Underline] } } },
    box: {
      color: Tokens.Gray({ value: 11 }),
      states: { checked: { color: Tokens.Accent({ value: 9 }), attributes: [Tui.Attribute.Bold] } }
    }
  }
})

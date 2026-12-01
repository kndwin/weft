import * as Recipe from "@weft/design-system/recipe"
import * as Tui from "@weft/engine-tui/tui"
import * as Tokens from "../token/contract.token.ts"
import { ButtonBaseRecipe } from "./button.component.recipe.ts"

export const ButtonTuiRecipe = Recipe.makeOverride(
  ButtonBaseRecipe,
  Tui.Target
)({
  base: {
    root: {
      border: Tui.Border.Half,
      states: { focusVisible: { attributes: [Tui.Attribute.Bold, Tui.Attribute.Underline] } }
    }
  },
  variants: {
    tone: {
      neutral: { root: { background: Tokens.Gray({ value: 3 }) } }
    }
  }
})

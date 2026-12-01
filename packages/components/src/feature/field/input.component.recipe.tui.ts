import * as Recipe from "@weft/design-system/recipe"
import * as Tui from "@weft/engine-tui/tui"
import * as Tokens from "../../platform/token/contract.token.ts"
import { InputBaseRecipe } from "./input.component.recipe.ts"

export const InputTuiRecipe = Recipe.makeOverride(
  InputBaseRecipe,
  Tui.Target
)({
  base: {
    root: {
      border: Tui.Border.Rounded,
      states: { focusVisible: { borderColor: Tokens.Accent({ value: 9 }) } }
    }
  }
})

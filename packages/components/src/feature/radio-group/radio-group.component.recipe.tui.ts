import * as Recipe from "@weft/design-system/Recipe"
import * as Tui from "@weft/engine-tui/Tui"
import * as Tokens from "../../platform/token/contract.token.ts"
import { RadioGroupBaseRecipe } from "./radio-group.component.recipe.ts"

export const RadioGroupTuiRecipe = Recipe.makeOverride(
  RadioGroupBaseRecipe,
  Tui.Target
)({
  base: {
    item: { states: { focusVisible: { attributes: [Tui.Attribute.Bold, Tui.Attribute.Underline] } } },
    radio: {
      color: Tokens.Gray({ value: 11 }),
      states: { checked: { color: Tokens.Accent({ value: 9 }), attributes: [Tui.Attribute.Bold] } }
    }
  },
  variants: {
    orientation: {
      horizontal: { root: { gap: Tokens.Spacing({ value: 4 }) } },
      vertical: { root: { gap: Tokens.Spacing({ value: 1 }) } }
    }
  }
})

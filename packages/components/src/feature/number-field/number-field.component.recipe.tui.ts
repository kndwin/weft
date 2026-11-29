import * as Recipe from "@weft/design-system/Recipe"
import * as Tui from "@weft/engine-tui/Tui"
import * as Tokens from "../../platform/token/contract.token.ts"
import { NumberFieldBaseRecipe } from "./number-field.component.recipe.ts"

export const NumberFieldTuiRecipe = Recipe.makeOverride(
  NumberFieldBaseRecipe,
  Tui.Target
)({
  base: {
    group: { border: Tui.Border.Rounded },
    input: { attributes: [Tui.Attribute.Bold] },
    step: {
      border: Tui.Border.Half,
      paddingInline: Tokens.Spacing({ value: 4 }),
      background: Tokens.Gray({ value: 3 }),
      color: Tokens.Gray({ value: 12 }),
      states: { focusVisible: { background: Tokens.Accent({ value: 9 }), color: Tokens.Accent.Contrast } }
    }
  }
})

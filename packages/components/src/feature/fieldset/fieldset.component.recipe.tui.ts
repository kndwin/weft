import * as Recipe from "@weft/design-system/Recipe"
import * as Style from "@weft/design-system/Style"
import * as Tui from "@weft/engine-tui/Tui"
import * as Tokens from "../../platform/token/contract.token.ts"
import { FieldsetBaseRecipe } from "./fieldset.component.recipe.ts"

export const FieldsetTuiRecipe = Recipe.makeOverride(
  FieldsetBaseRecipe,
  Tui.Target
)({
  base: {
    root: {
      maxWidth: Style.Length.Fill,
      border: Tui.Border.Rounded,
      background: Tokens.Gray({ value: 1 }),
      gap: Tokens.Spacing({ value: 2 }),
      paddingInline: Tokens.Spacing({ value: 3 }),
      paddingBlock: Tokens.Spacing({ value: 1 })
    },
    legend: { attributes: [Tui.Attribute.Bold] }
  }
})

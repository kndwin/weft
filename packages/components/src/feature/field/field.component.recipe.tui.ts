import * as Recipe from "@weft/design-system/Recipe"
import * as Style from "@weft/design-system/Style"
import * as Tui from "@weft/engine-tui/Tui"
import * as Tokens from "../../platform/token/contract.token.ts"
import { FieldBaseRecipe } from "./field.component.recipe.ts"

export const FieldTuiRecipe = Recipe.makeOverride(
  FieldBaseRecipe,
  Tui.Target
)({
  base: {
    root: { gap: Tokens.Spacing({ value: 1 }), maxWidth: Style.Length.Fill },
    label: { attributes: [Tui.Attribute.Bold] }
  }
})

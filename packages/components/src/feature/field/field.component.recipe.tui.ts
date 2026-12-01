import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as Tui from "@weft/engine-tui/tui"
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

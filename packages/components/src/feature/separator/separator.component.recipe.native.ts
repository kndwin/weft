import * as Recipe from "@weft/design-system/recipe"
import * as Native from "@weft/engine-native/native"
import * as Tokens from "../../platform/token/contract.token.ts"
import { SeparatorBaseRecipe } from "./separator.component.recipe.ts"

export const SeparatorNativeRecipe = Recipe.makeOverride(
  SeparatorBaseRecipe,
  Native.Target
)({
  base: {
    root: { fontFamily: Tokens.Font.Body, fontSize: Tokens.Text({ value: 2 }), color: Tokens.Gray({ value: 12 }) }
  },
  variants: {
    orientation: {
      horizontal: { root: { marginBlock: Tokens.Spacing({ value: 3 }) } },
      vertical: { root: { marginInline: Tokens.Spacing({ value: 3 }) } }
    }
  }
})

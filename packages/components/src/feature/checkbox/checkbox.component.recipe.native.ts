import * as Recipe from "@weft/design-system/Recipe"
import * as Style from "@weft/design-system/Style"
import * as Native from "@weft/engine-native/Native"
import * as Tokens from "../../platform/token/contract.token.ts"
import { CheckboxBaseRecipe } from "./checkbox.component.recipe.ts"

export const CheckboxNativeRecipe = Recipe.makeOverride(
  CheckboxBaseRecipe,
  Native.Target
)({
  base: {
    box: {
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Center,
      borderRadius: Tokens.Radius.Check,
      borderCurve: Native.BorderCurve.Continuous
    },
    indicator: {
      color: Tokens.Accent.Contrast,
      fontSize: Tokens.Text({ value: 1 }),
      fontWeight: Tokens.Weight.Semibold
    }
  }
})

import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as Native from "@weft/engine-native/native"
import * as Tokens from "../../platform/token/contract.token.ts"
import { NumberFieldBaseRecipe } from "./number-field.component.recipe.ts"

export const NumberFieldNativeRecipe = Recipe.makeOverride(
  NumberFieldBaseRecipe,
  Native.Target
)({
  base: {
    group: {
      flexDirection: Style.FlexDirection.Row,
      alignItems: Style.Align.Stretch,
      borderRadius: Tokens.Radius.Control,
      borderCurve: Native.BorderCurve.Continuous
    },
    input: { fontWeight: Tokens.Weight.Medium },
    step: {
      background: Tokens.Gray({ value: 2 }),
      color: Tokens.Accent({ value: 11 })
    }
  }
})

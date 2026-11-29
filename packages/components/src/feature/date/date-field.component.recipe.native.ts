import * as Recipe from "@weft/design-system/Recipe"
import * as Native from "@weft/engine-native/Native"
import * as Tokens from "../../platform/token/contract.token.ts"
import { DateFieldBaseRecipe } from "./date-field.component.recipe.ts"

export const DateFieldNativeRecipe = Recipe.makeOverride(
  DateFieldBaseRecipe,
  Native.Target
)({
  base: {
    input: {
      borderRadius: Tokens.Radius.Control,
      borderCurve: Native.BorderCurve.Continuous,
      states: { focusVisible: { borderColor: Tokens.Accent({ value: 9 }) } }
    },
    trigger: {
      borderRadius: Tokens.Radius.Control,
      borderCurve: Native.BorderCurve.Continuous,
      fontSize: Tokens.Text({ value: 3 })
    },
    popup: {
      borderRadius: Tokens.Radius.Container,
      borderCurve: Native.BorderCurve.Continuous,
      boxShadow: Tokens.Shadow.Overlay
    }
  }
})

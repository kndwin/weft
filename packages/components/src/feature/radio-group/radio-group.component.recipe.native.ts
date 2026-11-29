import * as Recipe from "@weft/design-system/Recipe"
import * as Style from "@weft/design-system/Style"
import * as Native from "@weft/engine-native/Native"
import * as Tokens from "../../platform/token/contract.token.ts"
import { RadioGroupBaseRecipe } from "./radio-group.component.recipe.ts"

export const RadioGroupNativeRecipe = Recipe.makeOverride(
  RadioGroupBaseRecipe,
  Native.Target
)({
  base: {
    radio: {
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Center,
      borderRadius: Tokens.Radius.Full,
      states: { checked: { background: Tokens.Accent({ value: 9 }) } }
    },
    indicator: {
      width: Tokens.Spacing({ value: 2 }),
      height: Tokens.Spacing({ value: 2 }),
      borderRadius: Tokens.Radius.Full,
      background: Tokens.Accent.Contrast
    }
  }
})

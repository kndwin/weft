import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as Native from "@weft/engine-native/native"
import * as Tokens from "../../platform/token/contract.token.ts"
import { SliderBaseRecipe } from "./slider.component.recipe.ts"

export const SliderNativeRecipe = Recipe.makeOverride(
  SliderBaseRecipe,
  Native.Target
)({
  base: {
    root: {
      gap: Tokens.Spacing({ value: 2 }),
      fontFamily: Tokens.Font.Body,
      fontSize: Tokens.Text({ value: 2 }),
      color: Tokens.Gray({ value: 12 })
    },
    control: { color: Tokens.Gray({ value: 11 }) },
    track: { borderRadius: Tokens.Radius.Full },
    indicator: { left: Style.Length.Zero, borderRadius: Tokens.Radius.Full },
    thumb: {
      borderRadius: Tokens.Radius.Full,
      borderCurve: Native.BorderCurve.Circular,
      boxShadow: Tokens.Shadow.Control
    }
  }
})

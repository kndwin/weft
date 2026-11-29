import * as Recipe from "@weft/design-system/Recipe"
import * as Style from "@weft/design-system/Style"
import * as Native from "@weft/engine-native/Native"
import * as Tokens from "../../platform/token/contract.token.ts"
import { ScrollAreaBaseRecipe } from "./scroll-area.component.recipe.ts"

export const ScrollAreaNativeRecipe = Recipe.makeOverride(
  ScrollAreaBaseRecipe,
  Native.Target
)({
  base: {
    root: {
      borderRadius: Tokens.Radius.Container,
      borderCurve: Native.BorderCurve.Continuous
    },
    content: { gap: Tokens.Spacing({ value: 2 }) },
    scrollbar: {
      position: Style.Position.Absolute,
      top: Tokens.Spacing({ value: 1 }),
      bottom: Tokens.Spacing({ value: 1 }),
      right: Tokens.Spacing({ value: 1 }),
      width: Tokens.Spacing({ value: 1 }),
      padding: Style.Length.Zero
    },
    thumb: {
      position: Style.Position.Absolute,
      borderRadius: Tokens.Radius.Full,
      background: Tokens.Gray({ value: 8 })
    }
  }
})

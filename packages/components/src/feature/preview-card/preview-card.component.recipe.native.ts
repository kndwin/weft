import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as Native from "@weft/engine-native/native"
import * as Tokens from "../../platform/token/contract.token.ts"
import { PreviewCardBaseRecipe } from "./preview-card.component.recipe.ts"

export const PreviewCardNativeRecipe = Recipe.makeOverride(
  PreviewCardBaseRecipe,
  Native.Target
)({
  base: {
    trigger: { textDecoration: Style.TextDecoration.Underline },
    positioner: { gap: Tokens.Spacing({ value: 3 }) },
    popup: {
      gap: Tokens.Spacing({ value: 1 }),
      borderRadius: Tokens.Radius.Container,
      borderCurve: Native.BorderCurve.Continuous,
      boxShadow: Tokens.Shadow.Overlay
    }
  }
})

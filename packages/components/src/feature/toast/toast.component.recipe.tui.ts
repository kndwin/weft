import * as Recipe from "@weft/design-system/Recipe"
import * as Style from "@weft/design-system/Style"
import * as Tui from "@weft/engine-tui/Tui"
import * as Tokens from "../../platform/token/contract.token.ts"
import { ToastBaseRecipe } from "./toast.component.recipe.ts"

export const ToastTuiRecipe = Recipe.makeOverride(
  ToastBaseRecipe,
  Tui.Target
)({
  base: {
    viewport: {
      right: Style.Length.Zero,
      bottom: Style.Length.Zero,
      flexDirection: Style.FlexDirection.Column,
      gap: Tokens.Spacing({ value: 1 }),
      width: Tokens.Size.Panel
    },
    root: {
      border: Tui.Border.Rounded,
      paddingBlock: Tokens.Spacing({ value: 1 }),
      paddingInline: Tokens.Spacing({ value: 2 }),
      states: {
        success: { borderColor: Tokens.Accent({ value: 9 }) },
        error: { borderColor: Tokens.Danger({ value: 9 }) }
      }
    }
  }
})

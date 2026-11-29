import * as Recipe from "@weft/design-system/Recipe"
import * as Style from "@weft/design-system/Style"
import * as Tui from "@weft/engine-tui/Tui"
import * as Tokens from "../../platform/token/contract.token.ts"
import { DialogBaseRecipe } from "./dialog.component.recipe.ts"

export const DialogTuiRecipe = Recipe.makeOverride(
  DialogBaseRecipe,
  Tui.Target
)({
  base: {
    popup: {
      border: Tui.Border.Rounded,
      gap: Tokens.Spacing({ value: 2 }),
      paddingBlock: Tokens.Spacing({ value: 2 }),
      paddingInline: Tokens.Spacing({ value: 4 })
    },
    header: { gap: Tokens.Spacing({ value: 1 }) },
    title: { attributes: [Tui.Attribute.Bold] },
    close: {
      position: Style.Position.Relative,
      top: Style.Length.Zero,
      right: Style.Length.Zero,
      color: Tokens.Gray({ value: 11 })
    }
  }
})

import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as Tui from "@weft/engine-tui/tui"
import * as Tokens from "../../platform/token/contract.token.ts"
import { ScrollAreaBaseRecipe } from "./scroll-area.component.recipe.ts"

export const ScrollAreaTuiRecipe = Recipe.makeOverride(
  ScrollAreaBaseRecipe,
  Tui.Target
)({
  base: {
    root: { border: Tui.Border.Rounded },
    content: { paddingBlock: Style.Length.Zero, paddingInline: Tokens.Spacing({ value: 2 }) },
    scrollbar: {
      opacity: Style.Opacity({ value: 1 }),
      color: Tokens.Gray({ value: 6 })
    },
    thumb: { color: Tokens.Gray({ value: 9 }) }
  }
})

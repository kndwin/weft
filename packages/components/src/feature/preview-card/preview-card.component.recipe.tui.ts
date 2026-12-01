import * as Recipe from "@weft/design-system/recipe"
import * as Tui from "@weft/engine-tui/tui"
import * as Tokens from "../../platform/token/contract.token.ts"
import { PreviewCardBaseRecipe } from "./preview-card.component.recipe.ts"

export const PreviewCardTuiRecipe = Recipe.makeOverride(
  PreviewCardBaseRecipe,
  Tui.Target
)({
  base: {
    trigger: { attributes: [Tui.Attribute.Underline] },
    popup: {
      border: Tui.Border.Rounded,
      gap: Tokens.Spacing({ value: 1 }),
      paddingBlock: Tokens.Spacing({ value: 2 }),
      paddingInline: Tokens.Spacing({ value: 4 })
    }
  }
})

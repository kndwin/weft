import * as Recipe from "@weft/design-system/recipe"
import * as Tui from "@weft/engine-tui/tui"
import * as Tokens from "../../platform/token/contract.token.ts"
import { ContextMenuBaseRecipe } from "./context-menu.component.recipe.ts"

export const ContextMenuTuiRecipe = Recipe.makeOverride(
  ContextMenuBaseRecipe,
  Tui.Target
)({
  base: {
    area: {
      border: Tui.Border.Rounded,
      paddingBlock: Tokens.Spacing({ value: 2 }),
      paddingInline: Tokens.Spacing({ value: 4 }),
      minHeight: Tokens.Size.Control1,
      maxWidth: Tokens.Size.Panel
    }
  }
})

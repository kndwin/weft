import * as Recipe from "@weft/design-system/recipe"
import * as Tui from "@weft/engine-tui/tui"
import * as Tokens from "../../platform/token/contract.token.ts"
import { PopoverBaseRecipe } from "./popover.component.recipe.ts"

export const PopoverTuiRecipe = Recipe.makeOverride(
  PopoverBaseRecipe,
  Tui.Target
)({
  base: {
    popup: {
      border: Tui.Border.Rounded,
      gap: Tokens.Spacing({ value: 1 }),
      paddingBlock: Tokens.Spacing({ value: 2 }),
      paddingInline: Tokens.Spacing({ value: 4 })
    },
    title: { attributes: [Tui.Attribute.Bold] },
    body: { marginTop: Tokens.Spacing({ value: 2 }) }
  }
})

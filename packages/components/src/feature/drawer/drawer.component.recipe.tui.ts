import * as Recipe from "@weft/design-system/recipe"
import * as Tui from "@weft/engine-tui/tui"
import * as Tokens from "../../platform/token/contract.token.ts"
import { DrawerBaseRecipe } from "./drawer.component.recipe.ts"

export const DrawerTuiRecipe = Recipe.makeOverride(
  DrawerBaseRecipe,
  Tui.Target
)({
  base: {
    popup: {
      borderWidth: Tokens.Stroke.Border,
      border: Tui.Border.Rounded,
      gap: Tokens.Spacing({ value: 2 }),
      paddingBlock: Tokens.Spacing({ value: 2 }),
      paddingInline: Tokens.Spacing({ value: 4 })
    },
    title: { attributes: [Tui.Attribute.Bold] },
    handle: { color: Tokens.Gray({ value: 7 }) }
  }
})

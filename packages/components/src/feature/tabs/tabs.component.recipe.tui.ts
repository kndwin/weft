import * as Recipe from "@weft/design-system/Recipe"
import * as Style from "@weft/design-system/Style"
import * as Tui from "@weft/engine-tui/Tui"
import * as Tokens from "../../platform/token/contract.token.ts"
import { TabsBaseRecipe } from "./tabs.component.recipe.ts"

export const TabsTuiRecipe = Recipe.makeOverride(
  TabsBaseRecipe,
  Tui.Target
)({
  base: {
    root: { gap: Tokens.Spacing({ value: 2 }) },
    list: { borderColor: Tokens.Gray({ value: 6 }) },
    tab: {
      height: Style.Length.Auto,
      states: {
        focusVisible: { attributes: [Tui.Attribute.Underline] }
      }
    }
  }
})

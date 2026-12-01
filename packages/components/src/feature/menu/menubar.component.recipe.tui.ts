import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as Tui from "@weft/engine-tui/tui"
import * as Tokens from "../../platform/token/contract.token.ts"
import { MenubarBaseRecipe } from "./menubar.component.recipe.ts"

export const MenubarTuiRecipe = Recipe.makeOverride(
  MenubarBaseRecipe,
  Tui.Target
)({
  base: {
    root: { border: Tui.Border.Rounded, paddingInline: Tokens.Spacing({ value: 2 }) },
    trigger: {
      height: Style.Length.Auto,
      paddingInline: Tokens.Spacing({ value: 2 }),
      states: {
        open: { attributes: [Tui.Attribute.Bold] },
        focusVisible: { attributes: [Tui.Attribute.Underline] }
      }
    }
  }
})

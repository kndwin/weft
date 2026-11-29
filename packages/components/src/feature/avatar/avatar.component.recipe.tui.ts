import * as Recipe from "@weft/design-system/Recipe"
import * as Style from "@weft/design-system/Style"
import * as Tui from "@weft/engine-tui/Tui"
import { AvatarBaseRecipe } from "./avatar.component.recipe.ts"

export const AvatarTuiRecipe = Recipe.makeOverride(
  AvatarBaseRecipe,
  Tui.Target
)({
  base: { root: { borderWidth: Style.Length.Zero } },
  variants: { shape: { circle: { root: { border: Tui.Border.Half } } } }
})

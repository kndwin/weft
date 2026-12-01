import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as Tui from "@weft/engine-tui/tui"
import { AvatarBaseRecipe } from "./avatar.component.recipe.ts"

export const AvatarTuiRecipe = Recipe.makeOverride(
  AvatarBaseRecipe,
  Tui.Target
)({
  base: { root: { borderWidth: Style.Length.Zero } },
  variants: { shape: { circle: { root: { border: Tui.Border.Half } } } }
})

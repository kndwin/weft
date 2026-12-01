import * as Web from "@weft/engine-html-css/web"
import * as Recipe from "@weft/design-system/recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { AvatarBaseRecipe } from "./avatar.component.recipe.ts"

export const AvatarWebRecipe = Recipe.makeOverride(
  AvatarBaseRecipe,
  Web.Target
)({
  base: {
    root: { verticalAlign: Web.VerticalAlign.Middle, userSelect: Web.UserSelect.None },
    image: { objectFit: Web.ObjectFit.Cover }
  },
  variants: {
    shape: {
      circle: { root: { borderRadius: Tokens.Radius.Full } },
      square: { root: { borderRadius: Tokens.Radius.AvatarSquare } }
    }
  }
})

import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { AvatarRecipe } from "./avatar.component.recipe.ts"

export const AvatarWebRecipe = Recipe.makeOverride(
  AvatarRecipe,
  Web.Target
)({
  base: { root: { verticalAlign: "middle", userSelect: "none" }, image: { objectFit: "cover" } },
  variants: {
    shape: {
      circle: { root: { borderRadius: Tokens.Radius("full") } },
      square: { root: { borderRadius: Tokens.Radius("avatarSquare") } }
    }
  }
})

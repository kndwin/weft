import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { AvatarBaseRecipe } from "./avatar.component.recipe.ts"

export const AvatarWebRecipe = Recipe.makeOverride(
  AvatarBaseRecipe,
  Web.Target
)({
  base: {
    root: { verticalAlign: Web.VerticalAlign({ value: "middle" }), userSelect: Web.UserSelect({ value: "none" }) },
    image: { objectFit: Web.ObjectFit({ value: "cover" }) }
  },
  variants: {
    shape: {
      circle: { root: { borderRadius: Tokens.Radius({ value: "full" }) } },
      square: { root: { borderRadius: Tokens.Radius({ value: "avatarSquare" }) } }
    }
  }
})

import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { MenubarRecipe } from "./menubar.component.recipe.ts"

export const MenubarWebRecipe = Recipe.makeOverride(
  MenubarRecipe,
  Web.Target
)({
  base: {
    root: { borderRadius: Tokens.Radius("control") },
    trigger: {
      borderRadius: Tokens.Radius("control"),
      cursor: "pointer",
      states: {
        focusVisible: {
          outlineStyle: "solid",
          outlineWidth: Tokens.Stroke("focus"),
          outlineColor: Tokens.Colors("ring")
        },
        disabled: { cursor: "not-allowed" }
      }
    }
  }
})

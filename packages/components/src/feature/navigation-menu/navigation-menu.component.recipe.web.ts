import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { NavigationMenuRecipe } from "./navigation-menu.component.recipe.ts"

export const NavigationMenuWebRecipe = Recipe.makeOverride(
  NavigationMenuRecipe,
  Web.Target
)({
  base: {
    list: { listStyle: "none" },
    link: {
      borderRadius: Tokens.Radius("control"),
      transitionProperty: "background-color, color",
      states: {
        focusVisible: {
          outlineStyle: "solid",
          outlineWidth: Tokens.Stroke("focus"),
          outlineOffset: Tokens.Stroke("focusOffset"),
          outlineColor: Tokens.Colors("ring")
        }
      }
    }
  }
})

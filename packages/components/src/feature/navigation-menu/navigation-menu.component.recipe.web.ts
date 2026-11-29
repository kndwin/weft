import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { NavigationMenuBaseRecipe } from "./navigation-menu.component.recipe.ts"

export const NavigationMenuWebRecipe = Recipe.makeOverride(
  NavigationMenuBaseRecipe,
  Web.Target
)({
  base: {
    list: { listStyle: Web.ListStyle({ value: "none" }) },
    link: {
      borderRadius: Tokens.Radius({ value: "control" }),
      transitionProperty: Web.TransitionProperty({ value: ["background-color", "color"] }),
      states: {
        focusVisible: {
          outlineStyle: Web.OutlineStyle({ value: "solid" }),
          outlineWidth: Tokens.Stroke({ value: "focus" }),
          outlineOffset: Tokens.Stroke({ value: "focusOffset" }),
          outlineColor: Tokens.Colors({ value: "ring" })
        }
      }
    }
  }
})

import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as TokenLength from "@weft/design-system/TokenLength"
import * as Tokens from "../../platform/token/contract.token.ts"
import { PopoverRecipe } from "./popover.component.recipe.ts"

export const PopoverWebRecipe = Recipe.makeOverride(
  PopoverRecipe,
  Web.Target
)({
  base: {
    popup: {
      boxSizing: "border-box",
      maxHeight: TokenLength.makeCalc`100vh - ${Tokens.Size("header")} - ${Tokens.Spacing(6)}`,
      overflowY: "auto",
      borderRadius: Tokens.Radius("control"),
      boxShadow: Tokens.Shadow("overlay"),
      outlineStyle: "none",
      transformOrigin: "var(--transform-origin)",
      transitionProperty: "opacity, transform",
      states: { starting: { transform: "scale(0.96)" }, ending: { transform: "scale(0.96)" } }
    }
  }
})

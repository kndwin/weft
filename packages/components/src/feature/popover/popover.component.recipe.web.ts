import * as Style from "@weft/design-system/Style"
import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as TokenLength from "@weft/design-system/TokenLength"
import * as Tokens from "../../platform/token/contract.token.ts"
import { PopoverBaseRecipe } from "./popover.component.recipe.ts"

export const PopoverWebRecipe = Recipe.makeOverride(
  PopoverBaseRecipe,
  Web.Target
)({
  base: {
    popup: {
      boxSizing: Web.BoxSizing({ value: "border-box" }),
      maxHeight: TokenLength.makeCalc`100vh - ${Tokens.Size({ value: "header" })} - ${Tokens.Spacing({ value: 6 })}`,
      overflowY: Style.Overflow.Auto,
      borderRadius: Tokens.Radius({ value: "control" }),
      boxShadow: Tokens.Shadow({ value: "overlay" }),
      outlineStyle: Web.OutlineStyle({ value: "none" }),
      transformOrigin: Web.Var({ name: "transform-origin" }),
      transitionProperty: Web.TransitionProperty({ value: ["opacity", "transform"] }),
      states: { starting: { transform: Web.Scale({ value: 0.96 }) }, ending: { transform: Web.Scale({ value: 0.96 }) } }
    }
  }
})

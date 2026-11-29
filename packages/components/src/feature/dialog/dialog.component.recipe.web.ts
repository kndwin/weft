import * as Style from "@weft/design-system/Style"
import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { DialogBaseRecipe } from "./dialog.component.recipe.ts"

export const DialogWebRecipe = Recipe.makeOverride(
  DialogBaseRecipe,
  Web.Target
)({
  base: {
    backdrop: {
      position: Web.Position({ value: "fixed" }),
      transitionProperty: Web.TransitionProperty({ value: ["opacity"] })
    },
    viewport: {
      position: Web.Position({ value: "fixed" }),
      display: Web.Display({ value: "grid" }),
      placeItems: Web.PlaceItems({ value: "center" }),
      overflowY: Style.Overflow.Auto
    },
    popup: {
      boxSizing: Web.BoxSizing({ value: "border-box" }),
      borderRadius: Tokens.Radius({ value: "container" }),
      boxShadow: Tokens.Shadow({ value: "overlay" }),
      outlineStyle: Web.OutlineStyle({ value: "none" }),
      transitionProperty: Web.TransitionProperty({ value: ["opacity", "transform"] }),
      states: { starting: { transform: Web.Scale({ value: 0.96 }) }, ending: { transform: Web.Scale({ value: 0.96 }) } }
    },
    header: { paddingInlineEnd: Tokens.Spacing({ value: 6 }) }
  }
})

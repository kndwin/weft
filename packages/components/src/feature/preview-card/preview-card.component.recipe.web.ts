import * as Style from "@weft/design-system/Style"
import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { PreviewCardBaseRecipe } from "./preview-card.component.recipe.ts"

export const PreviewCardWebRecipe = Recipe.makeOverride(
  PreviewCardBaseRecipe,
  Web.Target
)({
  base: {
    trigger: {
      textDecorationLine: Style.TextDecoration.Underline,
      states: {
        focusVisible: {
          outlineStyle: Web.OutlineStyle({ value: "solid" }),
          outlineWidth: Tokens.Stroke({ value: "focus" }),
          outlineColor: Tokens.Colors({ value: "ring" })
        }
      }
    },
    popup: {
      boxSizing: Web.BoxSizing({ value: "border-box" }),
      borderRadius: Tokens.Radius({ value: "container" }),
      boxShadow: Tokens.Shadow({ value: "overlay" }),
      outlineStyle: Web.OutlineStyle({ value: "none" }),
      transformOrigin: Web.Var({ name: "transform-origin" }),
      transitionProperty: Web.TransitionProperty({ value: ["opacity", "transform"] }),
      states: { starting: { transform: Web.Scale({ value: 0.96 }) }, ending: { transform: Web.Scale({ value: 0.96 }) } }
    }
  }
})

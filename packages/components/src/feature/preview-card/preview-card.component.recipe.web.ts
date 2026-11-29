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
          outlineStyle: Web.OutlineStyle.Solid,
          outlineWidth: Tokens.Stroke.Focus,
          outlineColor: Tokens.Accent({ value: 8 })
        }
      }
    },
    popup: {
      boxSizing: Web.BoxSizing.BorderBox,
      borderRadius: Tokens.Radius.Container,
      boxShadow: Tokens.Shadow.Overlay,
      outlineStyle: Web.OutlineStyle.None,
      transformOrigin: Web.Var({ name: "transform-origin" }),
      transitionProperty: Web.TransitionProperty({ value: ["opacity", "transform"] }),
      states: { starting: { transform: Web.Scale({ value: 0.96 }) }, ending: { transform: Web.Scale({ value: 0.96 }) } }
    }
  }
})

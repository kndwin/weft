import * as Style from "@weft/design-system/Style"
import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { ToastBaseRecipe } from "./toast.component.recipe.ts"

export const ToastWebRecipe = Recipe.makeOverride(
  ToastBaseRecipe,
  Web.Target
)({
  base: {
    viewport: { position: Web.Position.Fixed },
    root: {
      boxSizing: Web.BoxSizing.BorderBox,
      paddingInlineEnd: Tokens.Spacing({ value: 8 }),
      borderLeftWidth: Tokens.Spacing({ value: 1 }),
      borderRadius: Tokens.Radius.Control,
      boxShadow: Tokens.Shadow.Overlay,
      transitionProperty: Web.TransitionProperty({ value: ["opacity", "transform"] }),
      states: {
        starting: { transform: Web.TranslateY({ value: Style.Length.Percent({ value: 25 }) }) },
        ending: { transform: Web.TranslateX({ value: Style.Length.Percent({ value: 25 }) }) },
        success: { borderLeftColor: Tokens.Accent({ value: 9 }) },
        error: { borderLeftColor: Tokens.Danger({ value: 9 }) }
      }
    }
  }
})

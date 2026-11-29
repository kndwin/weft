import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../token/contract.token.ts"
import { ButtonBaseRecipe } from "./button.component.recipe.ts"

export const ButtonWebRecipe = Recipe.makeOverride(
  ButtonBaseRecipe,
  Web.Target
)({
  base: {
    root: {
      borderRadius: Tokens.Radius({ value: "control" }),
      boxShadow: Tokens.Shadow({ value: "control" }),
      cursor: Web.Cursor({ value: "pointer" }),
      transitionProperty: Web.TransitionProperty({ value: ["background-color", "color", "border-color"] }),
      states: {
        disabled: { cursor: Web.Cursor({ value: "not-allowed" }) },
        focusVisible: {
          outlineStyle: Web.OutlineStyle({ value: "solid" }),
          outlineWidth: Tokens.Stroke({ value: "focus" }),
          outlineOffset: Tokens.Stroke({ value: "focusOffset" }),
          outlineColor: Tokens.Colors({ value: "ring" })
        }
      }
    }
  },
  variants: { tone: { ghost: { root: { boxShadow: Web.BoxShadow({ value: "none" }) } } } }
})

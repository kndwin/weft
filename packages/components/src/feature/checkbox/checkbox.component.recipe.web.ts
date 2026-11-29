import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { CheckboxBaseRecipe } from "./checkbox.component.recipe.ts"

export const CheckboxWebRecipe = Recipe.makeOverride(
  CheckboxBaseRecipe,
  Web.Target
)({
  base: {
    root: { cursor: Web.Cursor({ value: "pointer" }) },
    box: {
      display: Web.Display({ value: "inline-grid" }),
      placeItems: Web.PlaceItems({ value: "center" }),
      borderRadius: Tokens.Radius({ value: "check" }),
      cursor: Web.Cursor({ value: "pointer" }),
      transitionProperty: Web.TransitionProperty({ value: ["background-color", "border-color"] }),
      states: {
        focusVisible: {
          outlineStyle: Web.OutlineStyle({ value: "solid" }),
          outlineWidth: Tokens.Stroke({ value: "focus" }),
          outlineOffset: Tokens.Stroke({ value: "focusOffset" }),
          outlineColor: Tokens.Colors({ value: "ring" })
        },
        disabled: { cursor: Web.Cursor({ value: "not-allowed" }) }
      }
    }
  }
})

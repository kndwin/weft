import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { NumberFieldRecipe } from "./number-field.component.recipe.ts"

export const NumberFieldWebRecipe = Recipe.makeOverride(
  NumberFieldRecipe,
  Web.Target
)({
  base: {
    label: { cursor: "ew-resize" },
    group: { borderRadius: Tokens.Radius("control"), transitionProperty: "border-color" },
    input: { fontVariantNumeric: "tabular-nums", outlineStyle: "none" },
    step: {
      cursor: "pointer",
      states: {
        focusVisible: {
          outlineStyle: "solid",
          outlineWidth: Tokens.Stroke("focus"),
          outlineColor: Tokens.Colors("ring")
        },
        disabled: { cursor: "not-allowed" }
      }
    }
  }
})

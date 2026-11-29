import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { NumberFieldBaseRecipe } from "./number-field.component.recipe.ts"

export const NumberFieldWebRecipe = Recipe.makeOverride(
  NumberFieldBaseRecipe,
  Web.Target
)({
  base: {
    label: { cursor: Web.Cursor({ value: "ew-resize" }) },
    group: {
      borderRadius: Tokens.Radius({ value: "control" }),
      transitionProperty: Web.TransitionProperty({ value: ["border-color"] })
    },
    input: {
      fontVariantNumeric: Web.FontVariantNumeric({ value: "tabular-nums" }),
      outlineStyle: Web.OutlineStyle({ value: "none" })
    },
    step: {
      cursor: Web.Cursor({ value: "pointer" }),
      states: {
        focusVisible: {
          outlineStyle: Web.OutlineStyle({ value: "solid" }),
          outlineWidth: Tokens.Stroke({ value: "focus" }),
          outlineColor: Tokens.Colors({ value: "ring" })
        },
        disabled: { cursor: Web.Cursor({ value: "not-allowed" }) }
      }
    }
  }
})

import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { DateFieldBaseRecipe } from "./date-field.component.recipe.ts"

export const DateFieldWebRecipe = Recipe.makeOverride(
  DateFieldBaseRecipe,
  Web.Target
)({
  base: {
    input: {
      boxSizing: Web.BoxSizing({ value: "border-box" }),
      fontVariantNumeric: Web.FontVariantNumeric({ value: "tabular-nums" }),
      borderRadius: Tokens.Radius({ value: "control" }),
      transitionProperty: Web.TransitionProperty({ value: ["border-color"] }),
      states: {
        focusVisible: {
          outlineStyle: Web.OutlineStyle({ value: "solid" }),
          outlineWidth: Tokens.Stroke({ value: "focus" }),
          outlineOffset: Tokens.Stroke({ value: "focusOffset" }),
          outlineColor: Tokens.Colors({ value: "ring" })
        },
        disabled: { cursor: Web.Cursor({ value: "not-allowed" }) }
      }
    },
    trigger: {
      borderRadius: Tokens.Radius({ value: "control" }),
      cursor: Web.Cursor({ value: "pointer" }),
      states: {
        focusVisible: {
          outlineStyle: Web.OutlineStyle({ value: "solid" }),
          outlineWidth: Tokens.Stroke({ value: "focus" }),
          outlineOffset: Tokens.Stroke({ value: "focusOffset" }),
          outlineColor: Tokens.Colors({ value: "ring" })
        },
        disabled: { cursor: Web.Cursor({ value: "not-allowed" }) }
      }
    },
    popup: {
      borderRadius: Tokens.Radius({ value: "container" }),
      boxShadow: Tokens.Shadow({ value: "overlay" }),
      outlineStyle: Web.OutlineStyle({ value: "none" }),
      transformOrigin: Web.Var({ name: "transform-origin" }),
      transitionProperty: Web.TransitionProperty({ value: ["opacity", "transform"] }),
      states: { starting: { transform: Web.Scale({ value: 0.96 }) }, ending: { transform: Web.Scale({ value: 0.96 }) } }
    }
  }
})

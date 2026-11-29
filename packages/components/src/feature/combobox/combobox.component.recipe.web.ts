import * as Style from "@weft/design-system/Style"
import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as TokenLength from "@weft/design-system/TokenLength"
import * as Tokens from "../../platform/token/contract.token.ts"
import { ComboboxBaseRecipe } from "./combobox.component.recipe.ts"

export const ComboboxWebRecipe = Recipe.makeOverride(
  ComboboxBaseRecipe,
  Web.Target
)({
  base: {
    group: {
      boxSizing: Web.BoxSizing({ value: "border-box" }),
      paddingInlineStart: Tokens.Spacing({ value: 3 }),
      borderRadius: Tokens.Radius({ value: "control" }),
      transitionProperty: Web.TransitionProperty({ value: ["border-color"] })
    },
    input: { outlineStyle: Web.OutlineStyle({ value: "none" }) },
    button: {
      cursor: Web.Cursor({ value: "pointer" }),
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
      width: TokenLength.makeCalc`var(--anchor-width)`,
      overflowY: Style.Overflow.Auto,
      borderRadius: Tokens.Radius({ value: "control" }),
      boxShadow: Tokens.Shadow({ value: "overlay" }),
      transitionProperty: Web.TransitionProperty({ value: ["opacity", "transform"] }),
      states: { starting: { transform: Web.Scale({ value: 0.98 }) }, ending: { transform: Web.Scale({ value: 0.98 }) } }
    },
    item: {
      borderRadius: Tokens.Radius({ value: "control" }),
      cursor: Web.Cursor({ value: "pointer" }),
      states: { disabled: { cursor: Web.Cursor({ value: "not-allowed" }) } }
    }
  }
})

import * as Style from "@weft/design-system/Style"
import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as TokenLength from "@weft/design-system/TokenLength"
import * as Tokens from "../../platform/token/contract.token.ts"
import { SelectBaseRecipe } from "./select.component.recipe.ts"

export const SelectWebRecipe = Recipe.makeOverride(
  SelectBaseRecipe,
  Web.Target
)({
  base: {
    trigger: {
      boxSizing: Web.BoxSizing({ value: "border-box" }),
      borderRadius: Tokens.Radius({ value: "control" }),
      cursor: Web.Cursor({ value: "pointer" }),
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
    popup: {
      boxSizing: Web.BoxSizing({ value: "border-box" }),
      minWidth: TokenLength.makeCalc`var(--anchor-width)`,
      overflowY: Style.Overflow.Auto,
      borderRadius: Tokens.Radius({ value: "control" }),
      boxShadow: Tokens.Shadow({ value: "control" }),
      outlineStyle: Web.OutlineStyle({ value: "none" })
    },
    item: {
      borderRadius: Tokens.Radius({ value: "control" }),
      cursor: Web.Cursor({ value: "pointer" }),
      outlineStyle: Web.OutlineStyle({ value: "none" }),
      states: { disabled: { cursor: Web.Cursor({ value: "not-allowed" }) } }
    }
  }
})

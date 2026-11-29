import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as TokenLength from "@weft/design-system/TokenLength"
import * as Tokens from "../../platform/token/contract.token.ts"
import { SelectRecipe } from "./select.component.recipe.ts"

export const SelectWebRecipe = Recipe.makeOverride(
  SelectRecipe,
  Web.Target
)({
  base: {
    trigger: {
      boxSizing: "border-box",
      borderRadius: Tokens.Radius("control"),
      cursor: "pointer",
      transitionProperty: "border-color",
      states: {
        focusVisible: {
          outlineStyle: "solid",
          outlineWidth: Tokens.Stroke("focus"),
          outlineOffset: Tokens.Stroke("focusOffset"),
          outlineColor: Tokens.Colors("ring")
        },
        disabled: { cursor: "not-allowed" }
      }
    },
    popup: {
      boxSizing: "border-box",
      minWidth: TokenLength.makeCalc`var(--anchor-width)`,
      overflowY: "auto",
      borderRadius: Tokens.Radius("control"),
      boxShadow: Tokens.Shadow("control"),
      outlineStyle: "none"
    },
    item: {
      borderRadius: Tokens.Radius("control"),
      cursor: "pointer",
      outlineStyle: "none",
      states: { disabled: { cursor: "not-allowed" } }
    }
  }
})

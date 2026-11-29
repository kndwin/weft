import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as TokenLength from "@weft/design-system/TokenLength"
import * as Tokens from "../../platform/token/contract.token.ts"
import { ComboboxRecipe } from "./combobox.component.recipe.ts"

export const ComboboxWebRecipe = Recipe.makeOverride(
  ComboboxRecipe,
  Web.Target
)({
  base: {
    group: {
      boxSizing: "border-box",
      paddingInlineStart: Tokens.Spacing(3),
      borderRadius: Tokens.Radius("control"),
      transitionProperty: "border-color"
    },
    input: { outlineStyle: "none" },
    button: {
      cursor: "pointer",
      states: {
        focusVisible: {
          outlineStyle: "solid",
          outlineWidth: Tokens.Stroke("focus"),
          outlineColor: Tokens.Colors("ring")
        }
      }
    },
    popup: {
      boxSizing: "border-box",
      width: TokenLength.makeCalc`var(--anchor-width)`,
      overflowY: "auto",
      borderRadius: Tokens.Radius("control"),
      boxShadow: Tokens.Shadow("overlay"),
      transitionProperty: "opacity, transform",
      states: { starting: { transform: "scale(0.98)" }, ending: { transform: "scale(0.98)" } }
    },
    item: { borderRadius: Tokens.Radius("control"), cursor: "pointer", states: { disabled: { cursor: "not-allowed" } } }
  }
})

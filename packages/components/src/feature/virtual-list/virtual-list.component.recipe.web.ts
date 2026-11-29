import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { VirtualListRecipe } from "./virtual-list.component.recipe.ts"

export const VirtualListWebRecipe = Recipe.makeOverride(
  VirtualListRecipe,
  Web.Target
)({
  base: {
    viewport: {
      boxSizing: "border-box",
      overflowY: "auto",
      borderRadius: Tokens.Radius("container"),
      states: {
        focusVisible: {
          outlineStyle: "solid",
          outlineWidth: Tokens.Stroke("focus"),
          outlineOffset: Tokens.Stroke("focusOffset"),
          outlineColor: Tokens.Colors("ring")
        }
      }
    },
    list: { listStyle: "none" },
    item: {
      boxSizing: "border-box",
      fontVariantNumeric: "tabular-nums",
      borderBottomWidth: Tokens.Stroke("border"),
      borderBottomStyle: "solid",
      borderBottomColor: Tokens.Colors("border")
    }
  }
})

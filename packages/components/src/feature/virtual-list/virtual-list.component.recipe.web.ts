import * as Style from "@weft/design-system/Style"
import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { VirtualListBaseRecipe } from "./virtual-list.component.recipe.ts"

export const VirtualListWebRecipe = Recipe.makeOverride(
  VirtualListBaseRecipe,
  Web.Target
)({
  base: {
    viewport: {
      boxSizing: Web.BoxSizing({ value: "border-box" }),
      overflowY: Style.Overflow.Auto,
      borderRadius: Tokens.Radius({ value: "container" }),
      states: {
        focusVisible: {
          outlineStyle: Web.OutlineStyle({ value: "solid" }),
          outlineWidth: Tokens.Stroke({ value: "focus" }),
          outlineOffset: Tokens.Stroke({ value: "focusOffset" }),
          outlineColor: Tokens.Colors({ value: "ring" })
        }
      }
    },
    list: { listStyle: Web.ListStyle({ value: "none" }) },
    item: {
      boxSizing: Web.BoxSizing({ value: "border-box" }),
      fontVariantNumeric: Web.FontVariantNumeric({ value: "tabular-nums" }),
      borderBottomWidth: Tokens.Stroke({ value: "border" }),
      borderBottomStyle: Style.BorderStyle.Solid,
      borderBottomColor: Tokens.Colors({ value: "border" })
    }
  }
})

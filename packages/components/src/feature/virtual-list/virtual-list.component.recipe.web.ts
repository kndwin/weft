import { themedScrollbar } from "../../platform/scrollbar/scrollbar.constant.ts"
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
      boxSizing: Web.BoxSizing.BorderBox,
      overflowY: Style.Overflow.Auto,
      ...themedScrollbar,
      borderRadius: Tokens.Radius.Container,
      states: {
        focusVisible: {
          outlineStyle: Web.OutlineStyle.Solid,
          outlineWidth: Tokens.Stroke.Focus,
          outlineOffset: Tokens.Stroke.FocusOffset,
          outlineColor: Tokens.Accent({ value: 8 })
        }
      }
    },
    list: { listStyle: Web.ListStyle.None },
    item: {
      boxSizing: Web.BoxSizing.BorderBox,
      fontVariantNumeric: Web.FontVariantNumeric.TabularNums,
      borderBottomWidth: Tokens.Stroke.Border,
      borderBottomStyle: Style.BorderStyle.Solid,
      borderBottomColor: Tokens.Gray({ value: 6 })
    }
  }
})

import * as Recipe from "@weft/design-system/Recipe"
import * as Style from "@weft/design-system/Style"
import * as Tui from "@weft/engine-tui/Tui"
import * as Tokens from "../../platform/token/contract.token.ts"
import { SortableListBaseRecipe } from "./sortable-list.component.recipe.ts"

export const SortableListTuiRecipe = Recipe.makeOverride(
  SortableListBaseRecipe,
  Tui.Target
)({
  base: {
    list: {
      maxWidth: Tokens.Size.Field,
      border: Tui.Border.Rounded,
      borderWidth: Tokens.Stroke.Border,
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Gray({ value: 6 })
    },
    item: {
      paddingBlock: Style.Length.Zero,
      paddingInline: Tokens.Spacing({ value: 2 }),
      borderWidth: Style.Length.Zero,
      states: {
        moving: {
          opacity: Style.Opacity({ value: 1 }),
          background: Tokens.Accent({ value: 9 }),
          color: Tokens.Accent.Contrast,
          attributes: [Tui.Attribute.Bold]
        }
      }
    },
    handle: {
      states: {
        focusVisible: { color: Tokens.Accent({ value: 9 }), attributes: [Tui.Attribute.Bold] },
        moving: { color: Tokens.Accent.Contrast }
      }
    }
  }
})

import * as Style from "@weft/design-system/Style"
import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { SortableListBaseRecipe } from "./sortable-list.component.recipe.ts"

export const SortableListWebRecipe = Recipe.makeOverride(
  SortableListBaseRecipe,
  Web.Target
)({
  base: {
    list: { boxSizing: Web.BoxSizing.BorderBox, listStyle: Web.ListStyle.None },
    item: {
      borderRadius: Tokens.Radius.Control,
      transitionProperty: Web.TransitionProperty({ value: ["border-color", "opacity"] }),
      states: {
        dropBefore: {
          borderTopColor: Tokens.Accent({ value: 9 }),
          borderTopWidth: Tokens.Stroke.Focus
        },
        dropAfter: {
          borderBottomColor: Tokens.Accent({ value: 9 }),
          borderBottomWidth: Tokens.Stroke.Focus
        }
      }
    },
    handle: {
      borderRadius: Tokens.Radius.Control,
      cursor: Web.Cursor.Grab,
      touchAction: Web.TouchAction.None,
      states: {
        focusVisible: {
          outlineStyle: Web.OutlineStyle.Solid,
          outlineWidth: Tokens.Stroke.Focus,
          outlineColor: Tokens.Accent({ value: 8 })
        },
        moving: { cursor: Web.Cursor.Grabbing },
        disabled: { cursor: Web.Cursor.NotAllowed }
      }
    },
    status: { clipPath: Web.ClipInset({ value: Style.Length.Percent({ value: 50 }) }) }
  },
  variants: { stacked: { true: { label: { order: Web.Order({ value: -1 }) } } } }
})

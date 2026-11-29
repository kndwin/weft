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
    list: { boxSizing: Web.BoxSizing({ value: "border-box" }), listStyle: Web.ListStyle({ value: "none" }) },
    item: {
      borderRadius: Tokens.Radius({ value: "control" }),
      transitionProperty: Web.TransitionProperty({ value: ["border-color", "opacity"] }),
      states: {
        dropBefore: {
          borderTopColor: Tokens.Colors({ value: "accent" }),
          borderTopWidth: Tokens.Stroke({ value: "focus" })
        },
        dropAfter: {
          borderBottomColor: Tokens.Colors({ value: "accent" }),
          borderBottomWidth: Tokens.Stroke({ value: "focus" })
        }
      }
    },
    handle: {
      borderRadius: Tokens.Radius({ value: "control" }),
      cursor: Web.Cursor({ value: "grab" }),
      touchAction: Web.TouchAction({ value: "none" }),
      states: {
        focusVisible: {
          outlineStyle: Web.OutlineStyle({ value: "solid" }),
          outlineWidth: Tokens.Stroke({ value: "focus" }),
          outlineColor: Tokens.Colors({ value: "ring" })
        },
        moving: { cursor: Web.Cursor({ value: "grabbing" }) },
        disabled: { cursor: Web.Cursor({ value: "not-allowed" }) }
      }
    },
    status: { clipPath: Web.ClipInset({ value: Style.Length.Percent({ value: 50 }) }) }
  },
  variants: { stacked: { true: { label: { order: Web.Order({ value: -1 }) } } } }
})

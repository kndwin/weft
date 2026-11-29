import * as Web from "@weft/engine-html-css/Web"
import * as Recipe from "@weft/design-system/Recipe"
import * as Tokens from "../../platform/token/contract.token.ts"
import { SortableListRecipe } from "./sortable-list.component.recipe.ts"

export const SortableListWebRecipe = Recipe.makeOverride(
  SortableListRecipe,
  Web.Target
)({
  base: {
    list: { boxSizing: "border-box", listStyle: "none" },
    item: {
      borderRadius: Tokens.Radius("control"),
      transitionProperty: "border-color, opacity",
      states: {
        dropBefore: { borderTopColor: Tokens.Colors("accent"), borderTopWidth: Tokens.Stroke("focus") },
        dropAfter: { borderBottomColor: Tokens.Colors("accent"), borderBottomWidth: Tokens.Stroke("focus") }
      }
    },
    handle: {
      borderRadius: Tokens.Radius("control"),
      cursor: "grab",
      touchAction: "none",
      states: {
        focusVisible: {
          outlineStyle: "solid",
          outlineWidth: Tokens.Stroke("focus"),
          outlineColor: Tokens.Colors("ring")
        },
        moving: { cursor: "grabbing" },
        disabled: { cursor: "not-allowed" }
      }
    },
    status: { clipPath: "inset(50%)" }
  },
  variants: { stacked: { true: { label: { order: -1 } } } }
})

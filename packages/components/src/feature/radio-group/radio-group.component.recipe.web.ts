import * as Web from "@weft/engine-html-css/web"
import * as Recipe from "@weft/design-system/recipe"
import * as TokenLength from "@weft/design-system/token-length"
import * as Tokens from "../../platform/token/contract.token.ts"
import { RadioGroupBaseRecipe } from "./radio-group.component.recipe.ts"

export const RadioGroupWebRecipe = Recipe.makeOverride(
  RadioGroupBaseRecipe,
  Web.Target
)({
  base: {
    item: { cursor: Web.Cursor.Pointer },
    radio: {
      display: Web.Display.InlineGrid,
      placeItems: Web.PlaceItems.Center,
      borderRadius: Tokens.Radius.Full,
      cursor: Web.Cursor.Pointer,
      transitionProperty: Web.TransitionProperty({ value: ["border-color"] }),
      states: {
        focusVisible: {
          outlineStyle: Web.OutlineStyle.Solid,
          outlineWidth: Tokens.Stroke.Focus,
          outlineOffset: Tokens.Stroke.FocusOffset,
          outlineColor: Tokens.Accent({ value: 8 })
        },
        disabled: { cursor: Web.Cursor.NotAllowed }
      }
    },
    indicator: {
      width: TokenLength.makeCalc`${Tokens.Size.Check} / 2`,
      height: TokenLength.makeCalc`${Tokens.Size.Check} / 2`,
      borderRadius: Tokens.Radius.Full
    }
  }
})

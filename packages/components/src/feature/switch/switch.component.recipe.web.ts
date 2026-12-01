import * as Web from "@weft/engine-html-css/web"
import * as Recipe from "@weft/design-system/recipe"
import * as TokenLength from "@weft/design-system/token-length"
import * as Tokens from "../../platform/token/contract.token.ts"
import { SwitchBaseRecipe } from "./switch.component.recipe.ts"

export const SwitchWebRecipe = Recipe.makeOverride(
  SwitchBaseRecipe,
  Web.Target
)({
  base: {
    root: { cursor: Web.Cursor.Pointer },
    track: {
      boxSizing: Web.BoxSizing.BorderBox,
      borderRadius: Tokens.Radius.Full,
      cursor: Web.Cursor.Pointer,
      transitionProperty: Web.TransitionProperty({ value: ["background-color"] }),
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
    thumb: {
      marginInline: TokenLength.makeCalc`(${Tokens.Size.SwitchHeight} - ${Tokens.Size.SwitchThumb}) / 2`,
      borderRadius: Tokens.Radius.Full,
      boxShadow: Tokens.Shadow.Control,
      transitionProperty: Web.TransitionProperty({ value: ["transform"] }),
      states: {
        checked: {
          transform: Web.TranslateX({
            value: TokenLength.makeCalc`${Tokens.Size.SwitchWidth} - ${Tokens.Size.SwitchHeight}`
          })
        }
      }
    }
  }
})

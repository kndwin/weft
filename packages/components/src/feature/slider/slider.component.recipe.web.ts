import * as Style from "@weft/design-system/style"
import * as Web from "@weft/engine-html-css/web"
import * as Recipe from "@weft/design-system/recipe"
import * as TokenLength from "@weft/design-system/token-length"
import * as Tokens from "../../platform/token/contract.token.ts"
import { SliderBaseRecipe } from "./slider.component.recipe.ts"

export const SliderWebRecipe = Recipe.makeOverride(
  SliderBaseRecipe,
  Web.Target
)({
  base: {
    control: { touchAction: Web.TouchAction.None, cursor: Web.Cursor.Pointer },
    track: { borderRadius: Tokens.Radius.Full },
    indicator: {
      left: TokenLength.makeCalc`var(--slider-indicator-start)`,
      width: TokenLength.makeCalc`var(--slider-indicator-size)`,
      borderRadius: Tokens.Radius.Full
    },
    thumb: {
      top: TokenLength.makeCalc`${Tokens.Size.SliderTrack} / 2`,
      left: TokenLength.makeCalc`var(--slider-thumb-position)`,
      transform: Web.Translate({ x: Style.Length.Percent({ value: -50 }), y: Style.Length.Percent({ value: -50 }) }),
      borderRadius: Tokens.Radius.Full,
      boxShadow: Tokens.Shadow.Control,
      states: {
        focus: {
          outlineStyle: Web.OutlineStyle.Solid,
          outlineWidth: Tokens.Stroke.Focus,
          outlineOffset: Tokens.Stroke.FocusOffset,
          outlineColor: Tokens.Accent({ value: 8 })
        },
        dragging: { cursor: Web.Cursor.Grabbing }
      }
    }
  }
})

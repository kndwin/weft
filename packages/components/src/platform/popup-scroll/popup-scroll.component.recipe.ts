import * as Recipe from "@weft/design-system/Recipe"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../token/contract.token.ts"
import { PopupScrollParts } from "./popup-scroll.parts.constant.ts"

export const PopupScrollBaseRecipe = Recipe.make(PopupScrollParts)({
  base: {
    root: { position: Style.Position.Relative, minHeight: Style.Length.Zero },
    viewport: { maxHeight: Tokens.Size.Popup },
    scrollbar: {
      width: Tokens.Spacing({ value: 2 }),
      padding: Tokens.Stroke.Border,
      opacity: Style.Opacity({ value: 0 }),
      transitionDuration: Tokens.Motion.Fast,
      states: {
        scrolling: { opacity: Style.Opacity({ value: 1 }) },
        hovering: { opacity: Style.Opacity({ value: 1 }) }
      }
    },
    thumb: { width: Style.Length.Fill, background: Tokens.Gray({ value: 6 }) }
  }
})

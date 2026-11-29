import * as Recipe from "@weft/design-system/Recipe"
import { ScrollAreaParts } from "./scroll-area.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const ScrollAreaBaseRecipe = Recipe.make(ScrollAreaParts)({
  base: {
    root: {
      width: Style.Length.Fill,
      height: Tokens.Size.Popup,
      overflow: Style.Overflow.Hidden,
      borderWidth: Tokens.Stroke.Border,
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Gray({ value: 6 })
    },
    viewport: { height: Style.Length.Fill },
    content: { padding: Tokens.Spacing({ value: 4 }) },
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

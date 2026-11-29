import * as Recipe from "@weft/design-system/Recipe"
import { ScrollAreaParts } from "./scroll-area.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const ScrollAreaRecipe = Recipe.make(ScrollAreaParts)({
  base: {
    root: {
      width: Style.Length.Fill,
      height: Tokens.Size("popup"),
      overflow: Style.Overflow.Hidden,
      borderWidth: Tokens.Stroke("border"),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors("border")
    },
    viewport: { height: Style.Length.Fill },
    content: { padding: Tokens.Spacing(4) },
    scrollbar: {
      width: Tokens.Spacing(2),
      padding: Tokens.Stroke("border"),
      opacity: Style.Opacity({ value: 0 }),
      transitionDuration: Tokens.Motion("fast"),
      states: {
        scrolling: { opacity: Style.Opacity({ value: 1 }) },
        hovering: { opacity: Style.Opacity({ value: 1 }) }
      }
    },
    thumb: { width: Style.Length.Fill, background: Tokens.Colors("border") }
  }
})

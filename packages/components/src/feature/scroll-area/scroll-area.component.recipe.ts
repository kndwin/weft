import * as Recipe from "@weft/design-system/Recipe"
import { ScrollAreaParts } from "./scroll-area.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const ScrollAreaBaseRecipe = Recipe.make(ScrollAreaParts)({
  base: {
    root: {
      width: Style.Length.Fill,
      height: Tokens.Size({ value: "popup" }),
      overflow: Style.Overflow.Hidden,
      borderWidth: Tokens.Stroke({ value: "border" }),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors({ value: "border" })
    },
    viewport: { height: Style.Length.Fill },
    content: { padding: Tokens.Spacing({ value: 4 }) },
    scrollbar: {
      width: Tokens.Spacing({ value: 2 }),
      padding: Tokens.Stroke({ value: "border" }),
      opacity: Style.Opacity({ value: 0 }),
      transitionDuration: Tokens.Motion({ value: "fast" }),
      states: {
        scrolling: { opacity: Style.Opacity({ value: 1 }) },
        hovering: { opacity: Style.Opacity({ value: 1 }) }
      }
    },
    thumb: { width: Style.Length.Fill, background: Tokens.Colors({ value: "border" }) }
  }
})

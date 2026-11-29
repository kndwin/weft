import * as Recipe from "@weft/design-system/Recipe"
import * as TokenColor from "@weft/design-system/TokenColor"
import { PreviewCardParts } from "./preview-card.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const PreviewCardRecipe = Recipe.make(PreviewCardParts)({
  base: {
    trigger: {
      color: Tokens.Colors("accent"),
      fontWeight: Tokens.Weight("medium"),
      states: { hover: { color: Tokens.Colors("fg") } }
    },
    positioner: { background: TokenColor.makeAlpha(Tokens.Colors("surface"), 0) },
    popup: {
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.Column,
      gap: Tokens.Spacing(2),
      width: Tokens.Size("popup"),
      maxWidth: Style.Length.Fill,
      padding: Tokens.Spacing(4),
      fontFamily: Tokens.Font("body"),
      fontSize: Tokens.Text(2),
      lineHeight: Style.LineHeight({ value: 1.5 }),
      color: Tokens.Colors("fg"),
      background: Tokens.Colors("surface"),
      borderWidth: Tokens.Stroke("border"),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors("border"),
      transitionDuration: Tokens.Motion("fast"),
      states: { starting: { opacity: Style.Opacity({ value: 0 }) }, ending: { opacity: Style.Opacity({ value: 0 }) } }
    }
  }
})

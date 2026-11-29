import * as Recipe from "@weft/design-system/Recipe"
import * as TokenColor from "@weft/design-system/TokenColor"
import { TooltipParts } from "./tooltip.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const TooltipRecipe = Recipe.make(TooltipParts)({
  base: {
    positioner: {
      margin: Style.Length.Zero,
      padding: Style.Length.Zero,
      borderWidth: Style.Length.Zero,
      background: TokenColor.makeAlpha(Tokens.Colors("surface"), 0),
      overflow: Style.Overflow.Visible
    },
    popup: {
      maxWidth: Tokens.Size("tooltip"),
      paddingBlock: Tokens.Spacing(1),
      paddingInline: Tokens.Spacing(2),
      fontFamily: Tokens.Font("body"),
      fontSize: Tokens.Text(1),
      lineHeight: Style.LineHeight({ value: 1.4 }),
      color: Tokens.Colors("surface"),
      background: Tokens.Colors("fg")
    }
  }
})

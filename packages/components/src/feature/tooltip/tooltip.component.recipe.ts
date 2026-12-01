import * as Recipe from "@weft/design-system/recipe"
import * as TokenColor from "@weft/design-system/token-color"
import { TooltipParts } from "./tooltip.parts.constant.ts"
import * as Style from "@weft/design-system/style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const TooltipBaseRecipe = Recipe.make(TooltipParts)({
  base: {
    positioner: {
      margin: Style.Length.Zero,
      padding: Style.Length.Zero,
      borderWidth: Style.Length.Zero,
      background: TokenColor.makeAlpha({ color: Tokens.Gray({ value: 1 }), percent: 0 }),
      overflow: Style.Overflow.Visible
    },
    popup: {
      maxWidth: Tokens.Size.Tooltip,
      paddingBlock: Tokens.Spacing({ value: 1 }),
      paddingInline: Tokens.Spacing({ value: 2 }),
      fontFamily: Tokens.Font.Body,
      fontSize: Tokens.Text({ value: 1 }),
      lineHeight: Style.LineHeight({ value: 1.4 }),
      color: Tokens.Gray({ value: 1 }),
      background: Tokens.Gray({ value: 12 })
    }
  }
})

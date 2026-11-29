import * as Recipe from "@weft/design-system/Recipe"
import * as TokenColor from "@weft/design-system/TokenColor"
import { TooltipParts } from "./tooltip.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const TooltipBaseRecipe = Recipe.make(TooltipParts)({
  base: {
    positioner: {
      margin: Style.Length.Zero,
      padding: Style.Length.Zero,
      borderWidth: Style.Length.Zero,
      background: TokenColor.makeAlpha({ color: Tokens.Colors({ value: "surface" }), percent: 0 }),
      overflow: Style.Overflow.Visible
    },
    popup: {
      maxWidth: Tokens.Size({ value: "tooltip" }),
      paddingBlock: Tokens.Spacing({ value: 1 }),
      paddingInline: Tokens.Spacing({ value: 2 }),
      fontFamily: Tokens.Font({ value: "body" }),
      fontSize: Tokens.Text({ value: 1 }),
      lineHeight: Style.LineHeight({ value: 1.4 }),
      color: Tokens.Colors({ value: "surface" }),
      background: Tokens.Colors({ value: "fg" })
    }
  }
})

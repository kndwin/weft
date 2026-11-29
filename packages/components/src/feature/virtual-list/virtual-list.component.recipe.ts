import * as Recipe from "@weft/design-system/Recipe"
import { VirtualListParts } from "./virtual-list.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const VirtualListRecipe = Recipe.make(VirtualListParts)({
  base: {
    viewport: {
      width: Style.Length.Fill,
      maxWidth: Tokens.Size("column"),
      height: Tokens.Size("popup"),
      fontFamily: Tokens.Font("body"),
      fontSize: Tokens.Text(2),
      color: Tokens.Colors("fg"),
      background: Tokens.Colors("surface"),
      borderWidth: Tokens.Stroke("border"),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors("border")
    },
    list: { margin: Style.Length.Zero, padding: Style.Length.Zero },
    item: {
      display: Style.Display.Flex,
      alignItems: Style.Align.Center,
      height: Tokens.Size("control2"),
      paddingInline: Tokens.Spacing(3)
    }
  }
})

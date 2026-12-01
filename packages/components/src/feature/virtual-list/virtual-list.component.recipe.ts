import * as Recipe from "@weft/design-system/recipe"
import { VirtualListParts } from "./virtual-list.parts.constant.ts"
import * as Style from "@weft/design-system/style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const VirtualListBaseRecipe = Recipe.make(VirtualListParts)({
  base: {
    viewport: {
      width: Style.Length.Fill,
      maxWidth: Tokens.Size.Column,
      height: Tokens.Size.Popup,
      fontFamily: Tokens.Font.Body,
      fontSize: Tokens.Text({ value: 2 }),
      color: Tokens.Gray({ value: 12 }),
      background: Tokens.Gray({ value: 1 }),
      borderWidth: Tokens.Stroke.Border,
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Gray({ value: 6 })
    },
    list: { margin: Style.Length.Zero, padding: Style.Length.Zero },
    item: {
      display: Style.Display.Flex,
      alignItems: Style.Align.Center,
      height: Tokens.Size.Control2,
      paddingInline: Tokens.Spacing({ value: 3 })
    }
  }
})

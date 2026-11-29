import * as Recipe from "@weft/design-system/Recipe"
import { VirtualListParts } from "./virtual-list.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const VirtualListBaseRecipe = Recipe.make(VirtualListParts)({
  base: {
    viewport: {
      width: Style.Length.Fill,
      maxWidth: Tokens.Size({ value: "column" }),
      height: Tokens.Size({ value: "popup" }),
      fontFamily: Tokens.Font({ value: "body" }),
      fontSize: Tokens.Text({ value: 2 }),
      color: Tokens.Colors({ value: "fg" }),
      background: Tokens.Colors({ value: "surface" }),
      borderWidth: Tokens.Stroke({ value: "border" }),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors({ value: "border" })
    },
    list: { margin: Style.Length.Zero, padding: Style.Length.Zero },
    item: {
      display: Style.Display.Flex,
      alignItems: Style.Align.Center,
      height: Tokens.Size({ value: "control2" }),
      paddingInline: Tokens.Spacing({ value: 3 })
    }
  }
})

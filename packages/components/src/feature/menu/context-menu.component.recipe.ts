import * as Recipe from "@weft/design-system/Recipe"
import { ContextMenuParts } from "./context-menu.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const ContextMenuRecipe = Recipe.make(ContextMenuParts)({
  base: {
    area: {
      display: Style.Display.Flex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Center,
      width: Style.Length.Fill,
      maxWidth: Tokens.Size("column"),
      minHeight: Tokens.Size("header"),
      padding: Tokens.Spacing(6),
      fontFamily: Tokens.Font("body"),
      fontSize: Tokens.Text(2),
      color: Tokens.Colors("fgMuted"),
      borderWidth: Tokens.Stroke("border"),
      borderStyle: Style.BorderStyle.Dashed,
      borderColor: Tokens.Colors("border"),
      states: { open: { borderColor: Tokens.Colors("ring"), color: Tokens.Colors("fg") } }
    }
  }
})

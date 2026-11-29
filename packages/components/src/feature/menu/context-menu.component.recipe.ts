import * as Recipe from "@weft/design-system/Recipe"
import { ContextMenuParts } from "./context-menu.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const ContextMenuBaseRecipe = Recipe.make(ContextMenuParts)({
  base: {
    area: {
      display: Style.Display.Flex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Center,
      width: Style.Length.Fill,
      maxWidth: Tokens.Size({ value: "column" }),
      minHeight: Tokens.Size({ value: "header" }),
      padding: Tokens.Spacing({ value: 6 }),
      fontFamily: Tokens.Font({ value: "body" }),
      fontSize: Tokens.Text({ value: 2 }),
      color: Tokens.Colors({ value: "fgMuted" }),
      borderWidth: Tokens.Stroke({ value: "border" }),
      borderStyle: Style.BorderStyle.Dashed,
      borderColor: Tokens.Colors({ value: "border" }),
      states: { open: { borderColor: Tokens.Colors({ value: "ring" }), color: Tokens.Colors({ value: "fg" }) } }
    }
  }
})

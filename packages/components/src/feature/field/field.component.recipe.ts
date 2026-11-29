import * as Recipe from "@weft/design-system/Recipe"
import { FieldParts } from "./field.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const FieldRecipe = Recipe.make(FieldParts)({
  base: {
    root: {
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.Column,
      gap: Tokens.Spacing(2),
      width: Style.Length.Fill,
      maxWidth: Tokens.Size("field"),
      fontFamily: Tokens.Font("body"),
      states: { disabled: { opacity: Style.Opacity({ value: 0.6 }) } }
    },
    label: { fontSize: Tokens.Text(2), fontWeight: Tokens.Weight("medium"), color: Tokens.Colors("fg") },
    description: { margin: Style.Length.Zero, fontSize: Tokens.Text(1), color: Tokens.Colors("fgMuted") },
    error: { fontSize: Tokens.Text(1), fontWeight: Tokens.Weight("medium"), color: Tokens.Colors("danger") }
  }
})

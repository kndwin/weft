import * as Recipe from "@weft/design-system/Recipe"
import { FieldsetParts } from "./fieldset.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const FieldsetRecipe = Recipe.make(FieldsetParts)({
  base: {
    root: {
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.Column,
      gap: Tokens.Spacing(4),
      width: Style.Length.Fill,
      maxWidth: Tokens.Size("column"),
      margin: Style.Length.Zero,
      padding: Tokens.Spacing(4),
      fontFamily: Tokens.Font("body"),
      borderWidth: Tokens.Stroke("border"),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors("border"),
      states: { disabled: { opacity: Style.Opacity({ value: 0.6 }) } }
    },
    legend: { fontSize: Tokens.Text(2), fontWeight: Tokens.Weight("semibold"), color: Tokens.Colors("fg") }
  }
})

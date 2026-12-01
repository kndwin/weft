import * as Recipe from "@weft/design-system/recipe"
import { FieldParts } from "./field.parts.constant.ts"
import * as Style from "@weft/design-system/style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const FieldBaseRecipe = Recipe.make(FieldParts)({
  base: {
    root: {
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.Column,
      gap: Tokens.Spacing({ value: 2 }),
      width: Style.Length.Fill,
      maxWidth: Tokens.Size.Field,
      fontFamily: Tokens.Font.Body,
      states: { disabled: { opacity: Style.Opacity({ value: 0.6 }) } }
    },
    label: {
      fontSize: Tokens.Text({ value: 2 }),
      fontWeight: Tokens.Weight.Medium,
      color: Tokens.Gray({ value: 12 })
    },
    description: {
      margin: Style.Length.Zero,
      fontSize: Tokens.Text({ value: 1 }),
      color: Tokens.Gray({ value: 11 })
    },
    error: {
      fontSize: Tokens.Text({ value: 1 }),
      fontWeight: Tokens.Weight.Medium,
      color: Tokens.Danger({ value: 9 })
    }
  }
})

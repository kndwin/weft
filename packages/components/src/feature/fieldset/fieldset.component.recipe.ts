import * as Recipe from "@weft/design-system/recipe"
import { FieldsetParts } from "./fieldset.parts.constant.ts"
import * as Style from "@weft/design-system/style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const FieldsetBaseRecipe = Recipe.make(FieldsetParts)({
  base: {
    root: {
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.Column,
      gap: Tokens.Spacing({ value: 4 }),
      width: Style.Length.Fill,
      maxWidth: Tokens.Size.Column,
      margin: Style.Length.Zero,
      padding: Tokens.Spacing({ value: 4 }),
      fontFamily: Tokens.Font.Body,
      borderWidth: Tokens.Stroke.Border,
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Gray({ value: 6 }),
      states: { disabled: { opacity: Style.Opacity({ value: 0.6 }) } }
    },
    legend: {
      fontSize: Tokens.Text({ value: 2 }),
      fontWeight: Tokens.Weight.Semibold,
      color: Tokens.Gray({ value: 12 })
    }
  }
})

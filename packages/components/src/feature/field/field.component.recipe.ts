import * as Recipe from "@weft/design-system/Recipe"
import { FieldParts } from "./field.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const FieldBaseRecipe = Recipe.make(FieldParts)({
  base: {
    root: {
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.Column,
      gap: Tokens.Spacing({ value: 2 }),
      width: Style.Length.Fill,
      maxWidth: Tokens.Size({ value: "field" }),
      fontFamily: Tokens.Font({ value: "body" }),
      states: { disabled: { opacity: Style.Opacity({ value: 0.6 }) } }
    },
    label: {
      fontSize: Tokens.Text({ value: 2 }),
      fontWeight: Tokens.Weight({ value: "medium" }),
      color: Tokens.Colors({ value: "fg" })
    },
    description: {
      margin: Style.Length.Zero,
      fontSize: Tokens.Text({ value: 1 }),
      color: Tokens.Colors({ value: "fgMuted" })
    },
    error: {
      fontSize: Tokens.Text({ value: 1 }),
      fontWeight: Tokens.Weight({ value: "medium" }),
      color: Tokens.Colors({ value: "danger" })
    }
  }
})

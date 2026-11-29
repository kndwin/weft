import * as Recipe from "@weft/design-system/Recipe"
import { FieldsetParts } from "./fieldset.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const FieldsetBaseRecipe = Recipe.make(FieldsetParts)({
  base: {
    root: {
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.Column,
      gap: Tokens.Spacing({ value: 4 }),
      width: Style.Length.Fill,
      maxWidth: Tokens.Size({ value: "column" }),
      margin: Style.Length.Zero,
      padding: Tokens.Spacing({ value: 4 }),
      fontFamily: Tokens.Font({ value: "body" }),
      borderWidth: Tokens.Stroke({ value: "border" }),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors({ value: "border" }),
      states: { disabled: { opacity: Style.Opacity({ value: 0.6 }) } }
    },
    legend: {
      fontSize: Tokens.Text({ value: 2 }),
      fontWeight: Tokens.Weight({ value: "semibold" }),
      color: Tokens.Colors({ value: "fg" })
    }
  }
})

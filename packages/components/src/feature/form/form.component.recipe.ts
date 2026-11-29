import * as Recipe from "@weft/design-system/Recipe"
import { FormParts } from "./form.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const FormBaseRecipe = Recipe.make(FormParts)({
  base: {
    root: {
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.Column,
      gap: Tokens.Spacing({ value: 4 }),
      width: Style.Length.Fill,
      maxWidth: Tokens.Size({ value: "column" }),
      fontFamily: Tokens.Font({ value: "body" })
    }
  }
})

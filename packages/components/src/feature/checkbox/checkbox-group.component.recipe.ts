import * as Recipe from "@weft/design-system/recipe"
import { CheckboxGroupParts } from "./checkbox-group.parts.constant.ts"
import * as Style from "@weft/design-system/style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const CheckboxGroupBaseRecipe = Recipe.make(CheckboxGroupParts)({
  base: {
    root: {
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.Column,
      gap: Tokens.Spacing({ value: 2 }),
      states: { disabled: { opacity: Style.Opacity({ value: 0.6 }) } }
    },
    items: { display: Style.Display.Flex, flexDirection: Style.FlexDirection.Column, gap: Tokens.Spacing({ value: 2 }) }
  }
})

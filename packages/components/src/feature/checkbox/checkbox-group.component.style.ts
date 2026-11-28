import * as Recipe from "@weft/design-system/Recipe"
import { Spacing } from "../../platform/token/contract.token.ts"
import { CheckboxGroupParts } from "./checkbox-group.parts.constant.ts"

export const CheckboxGroupStyle = Recipe.make(CheckboxGroupParts)({
  base: {
    root: { display: "flex", flexDirection: "column", gap: Spacing[2], states: { disabled: { opacity: 0.6 } } },
    items: { display: "flex", flexDirection: "column", gap: Spacing[2], paddingInlineStart: Spacing[6] }
  }
})

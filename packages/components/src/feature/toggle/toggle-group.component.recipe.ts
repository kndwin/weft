import * as Recipe from "@weft/design-system/Recipe"
import { ToggleGroupParts } from "./toggle-group.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const ToggleGroupBaseRecipe = Recipe.make(ToggleGroupParts)({
  base: {
    root: {
      display: Style.Display.InlineFlex,
      gap: Tokens.Spacing({ value: 1 }),
      padding: Tokens.Spacing({ value: 1 }),
      background: Tokens.Colors({ value: "surface" }),
      borderWidth: Tokens.Stroke({ value: "border" }),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors({ value: "border" }),
      states: {
        vertical: { flexDirection: Style.FlexDirection.Column },
        disabled: { opacity: Style.Opacity({ value: 0.6 }) }
      }
    }
  }
})

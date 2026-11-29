import * as Recipe from "@weft/design-system/Recipe"
import { ToggleGroupParts } from "./toggle-group.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const ToggleGroupRecipe = Recipe.make(ToggleGroupParts)({
  base: {
    root: {
      display: Style.Display.InlineFlex,
      gap: Tokens.Spacing(1),
      padding: Tokens.Spacing(1),
      background: Tokens.Colors("surface"),
      borderWidth: Tokens.Stroke("border"),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors("border"),
      states: {
        vertical: { flexDirection: Style.FlexDirection.Column },
        disabled: { opacity: Style.Opacity({ value: 0.6 }) }
      }
    }
  }
})

import * as Recipe from "@weft/design-system/Recipe"
import { ToolbarParts } from "./toolbar.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const ToolbarBaseRecipe = Recipe.make(ToolbarParts)({
  base: {
    root: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      gap: Tokens.Spacing({ value: 1 }),
      padding: Tokens.Spacing({ value: 1 }),
      background: Tokens.Colors({ value: "surface" }),
      borderWidth: Tokens.Stroke({ value: "border" }),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors({ value: "border" })
    },
    separator: {
      alignSelf: Style.Align.Stretch,
      width: Tokens.Stroke({ value: "border" }),
      marginInline: Tokens.Spacing({ value: 1 }),
      background: Tokens.Colors({ value: "border" })
    }
  }
})

import * as Recipe from "@weft/design-system/Recipe"
import { ToolbarParts } from "./toolbar.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const ToolbarRecipe = Recipe.make(ToolbarParts)({
  base: {
    root: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      gap: Tokens.Spacing(1),
      padding: Tokens.Spacing(1),
      background: Tokens.Colors("surface"),
      borderWidth: Tokens.Stroke("border"),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors("border")
    },
    separator: {
      alignSelf: Style.Align.Stretch,
      width: Tokens.Stroke("border"),
      marginInline: Tokens.Spacing(1),
      background: Tokens.Colors("border")
    }
  }
})

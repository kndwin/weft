import * as Recipe from "@weft/design-system/recipe"
import { ToolbarParts } from "./toolbar.parts.constant.ts"
import * as Style from "@weft/design-system/style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const ToolbarBaseRecipe = Recipe.make(ToolbarParts)({
  base: {
    root: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      gap: Tokens.Spacing({ value: 1 }),
      padding: Tokens.Spacing({ value: 1 }),
      background: Tokens.Gray({ value: 1 }),
      borderWidth: Tokens.Stroke.Border,
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Gray({ value: 6 })
    },
    separator: {
      alignSelf: Style.Align.Stretch,
      width: Tokens.Stroke.Border,
      marginInline: Tokens.Spacing({ value: 1 }),
      background: Tokens.Gray({ value: 6 })
    }
  }
})

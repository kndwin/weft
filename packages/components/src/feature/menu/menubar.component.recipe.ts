import * as Recipe from "@weft/design-system/recipe"
import * as TokenColor from "@weft/design-system/token-color"
import { MenubarParts } from "./menubar.parts.constant.ts"
import * as Style from "@weft/design-system/style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const MenubarBaseRecipe = Recipe.make(MenubarParts)({
  base: {
    root: {
      display: Style.Display.InlineFlex,
      gap: Tokens.Spacing({ value: 1 }),
      padding: Tokens.Spacing({ value: 1 }),
      background: Tokens.Gray({ value: 1 }),
      borderWidth: Tokens.Stroke.Border,
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Gray({ value: 6 })
    },
    trigger: {
      height: Tokens.Size.Control1,
      paddingInline: Tokens.Spacing({ value: 3 }),
      fontFamily: Tokens.Font.Body,
      fontSize: Tokens.Text({ value: 2 }),
      fontWeight: Tokens.Weight.Medium,
      color: Tokens.Gray({ value: 12 }),
      background: TokenColor.makeAlpha({ color: Tokens.Gray({ value: 1 }), percent: 0 }),
      borderWidth: Style.Length.Zero,
      states: {
        hover: { background: Tokens.Gray({ value: 3 }) },
        open: { background: Tokens.Gray({ value: 3 }) },
        disabled: { opacity: Style.Opacity({ value: 0.5 }) }
      }
    }
  }
})

import * as Recipe from "@weft/design-system/Recipe"
import * as TokenColor from "@weft/design-system/TokenColor"
import { MenubarParts } from "./menubar.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const MenubarBaseRecipe = Recipe.make(MenubarParts)({
  base: {
    root: {
      display: Style.Display.InlineFlex,
      gap: Tokens.Spacing({ value: 1 }),
      padding: Tokens.Spacing({ value: 1 }),
      background: Tokens.Gray({ value: 1 }),
      borderWidth: Tokens.Stroke({ value: "border" }),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Gray({ value: 6 })
    },
    trigger: {
      height: Tokens.Size({ value: "control1" }),
      paddingInline: Tokens.Spacing({ value: 3 }),
      fontFamily: Tokens.Font({ value: "body" }),
      fontSize: Tokens.Text({ value: 2 }),
      fontWeight: Tokens.Weight({ value: "medium" }),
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

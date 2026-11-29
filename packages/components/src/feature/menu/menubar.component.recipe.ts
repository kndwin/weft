import * as Recipe from "@weft/design-system/Recipe"
import * as TokenColor from "@weft/design-system/TokenColor"
import { MenubarParts } from "./menubar.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const MenubarRecipe = Recipe.make(MenubarParts)({
  base: {
    root: {
      display: Style.Display.InlineFlex,
      gap: Tokens.Spacing(1),
      padding: Tokens.Spacing(1),
      background: Tokens.Colors("surface"),
      borderWidth: Tokens.Stroke("border"),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors("border")
    },
    trigger: {
      height: Tokens.Size("control1"),
      paddingInline: Tokens.Spacing(3),
      fontFamily: Tokens.Font("body"),
      fontSize: Tokens.Text(2),
      fontWeight: Tokens.Weight("medium"),
      color: Tokens.Colors("fg"),
      background: TokenColor.makeAlpha(Tokens.Colors("surface"), 0),
      borderWidth: Style.Length.Zero,
      states: {
        hover: { background: Tokens.Colors("surfaceMuted") },
        open: { background: Tokens.Colors("surfaceMuted") },
        disabled: { opacity: Style.Opacity({ value: 0.5 }) }
      }
    }
  }
})

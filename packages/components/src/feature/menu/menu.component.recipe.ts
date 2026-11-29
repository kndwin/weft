import * as Recipe from "@weft/design-system/Recipe"
import * as TokenColor from "@weft/design-system/TokenColor"
import { MenuParts } from "./menu.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const MenuRecipe = Recipe.make(MenuParts, { extend: ["dangerItem"] })({
  base: {
    positioner: {
      margin: Style.Length.Zero,
      borderWidth: Style.Length.Zero,
      background: TokenColor.makeAlpha(Tokens.Colors("surface"), 0),
      overflow: Style.Overflow.Visible
    },
    popup: {
      minWidth: Tokens.Size("column"),
      padding: Tokens.Spacing(1),
      fontFamily: Tokens.Font("body"),
      fontSize: Tokens.Text(2),
      color: Tokens.Colors("fg"),
      background: Tokens.Colors("surface"),
      borderWidth: Tokens.Stroke("border"),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors("border"),
      transitionDuration: Tokens.Motion("fast"),
      states: { starting: { opacity: Style.Opacity({ value: 0 }) }, ending: { opacity: Style.Opacity({ value: 0 }) } }
    },
    item: {
      display: Style.Display.Flex,
      alignItems: Style.Align.Center,
      paddingBlock: Tokens.Spacing(2),
      paddingInline: Tokens.Spacing(2),
      states: {
        highlighted: { background: Tokens.Colors("surfaceMuted") },
        disabled: { opacity: Style.Opacity({ value: 0.5 }) }
      }
    },
    dangerItem: { color: Tokens.Colors("danger") },
    separator: { height: Tokens.Stroke("border"), marginBlock: Tokens.Spacing(1), background: Tokens.Colors("border") }
  }
})

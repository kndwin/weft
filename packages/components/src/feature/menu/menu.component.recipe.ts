import * as Recipe from "@weft/design-system/Recipe"
import * as TokenColor from "@weft/design-system/TokenColor"
import { MenuParts } from "./menu.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const MenuBaseRecipe = Recipe.make(MenuParts, { extend: ["dangerItem"] })({
  base: {
    positioner: {
      margin: Style.Length.Zero,
      borderWidth: Style.Length.Zero,
      background: TokenColor.makeAlpha({ color: Tokens.Gray({ value: 1 }), percent: 0 }),
      overflow: Style.Overflow.Visible
    },
    popup: {
      minWidth: Tokens.Size({ value: "column" }),
      padding: Tokens.Spacing({ value: 1 }),
      fontFamily: Tokens.Font({ value: "body" }),
      fontSize: Tokens.Text({ value: 2 }),
      color: Tokens.Gray({ value: 12 }),
      background: Tokens.Gray({ value: 1 }),
      borderWidth: Tokens.Stroke({ value: "border" }),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Gray({ value: 6 }),
      transitionDuration: Tokens.Motion({ value: "fast" }),
      states: { starting: { opacity: Style.Opacity({ value: 0 }) }, ending: { opacity: Style.Opacity({ value: 0 }) } }
    },
    item: {
      display: Style.Display.Flex,
      alignItems: Style.Align.Center,
      paddingBlock: Tokens.Spacing({ value: 2 }),
      paddingInline: Tokens.Spacing({ value: 2 }),
      states: {
        highlighted: { background: Tokens.Gray({ value: 3 }) },
        disabled: { opacity: Style.Opacity({ value: 0.5 }) }
      }
    },
    dangerItem: { color: Tokens.Danger({ value: 9 }) },
    separator: {
      height: Tokens.Stroke({ value: "border" }),
      marginBlock: Tokens.Spacing({ value: 1 }),
      background: Tokens.Gray({ value: 6 })
    }
  }
})

import * as Recipe from "@weft/design-system/recipe"
import * as TokenColor from "@weft/design-system/token-color"
import { MenuParts } from "./menu.parts.constant.ts"
import * as Style from "@weft/design-system/style"
import * as Variant from "@weft/design-system/variant"
import { ControlSizeSchema } from "../../platform/scale/scales.schema.ts"
import * as Tokens from "../../platform/token/contract.token.ts"

export const MenuBaseRecipe = Recipe.make(MenuParts, { extend: ["dangerItem"] })({
  base: {
    positioner: {
      margin: Style.Length.Zero,
      padding: Style.Length.Zero,
      borderWidth: Style.Length.Zero,
      background: TokenColor.makeAlpha({ color: Tokens.Gray({ value: 1 }), percent: 0 }),
      overflow: Style.Overflow.Visible
    },
    popup: {
      minWidth: Tokens.Size.Column,
      padding: Tokens.Spacing({ value: 1 }),
      fontFamily: Tokens.Font.Body,
      fontSize: Tokens.Text({ value: 2 }),
      color: Tokens.Gray({ value: 12 }),
      background: Tokens.Gray({ value: 1 }),
      borderWidth: Tokens.Stroke.Border,
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Gray({ value: 6 }),
      transitionDuration: Tokens.Motion.Fast,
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
      height: Tokens.Stroke.Border,
      marginBlock: Tokens.Spacing({ value: 1 }),
      background: Tokens.Gray({ value: 6 })
    }
  },
  variants: {
    size: Variant.make(
      ControlSizeSchema,
      {
        1: {
          popup: { minWidth: Style.Length.Zero },
          item: { paddingBlock: Tokens.Spacing({ value: 1 }) }
        },
        2: {}
      },
      { default: "2" }
    )
  }
})

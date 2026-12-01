import * as Recipe from "@weft/design-system/recipe"
import * as TokenColor from "@weft/design-system/token-color"
import * as Variant from "@weft/design-system/variant"
import { CollapsibleParts } from "./collapsible.parts.constant.ts"
import * as Style from "@weft/design-system/style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const CollapsibleBaseRecipe = Recipe.make(CollapsibleParts)({
  base: {
    root: {
      width: Style.Length.Fill,
      maxWidth: Tokens.Size.Field,
      fontFamily: Tokens.Font.Body
    },
    trigger: {
      display: Style.Display.Flex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Between,
      gap: Tokens.Spacing({ value: 2 }),
      width: Style.Length.Fill,
      paddingBlock: Tokens.Spacing({ value: 2 }),
      paddingInline: Style.Length.Zero,
      fontFamily: Tokens.Font.Body,
      fontSize: Tokens.Text({ value: 2 }),
      fontWeight: Tokens.Weight.Medium,
      color: Tokens.Gray({ value: 12 }),
      background: TokenColor.makeAlpha({ color: Tokens.Gray({ value: 1 }), percent: 0 }),
      borderWidth: Style.Length.Zero,
      states: { disabled: { opacity: Style.Opacity({ value: 0.5 }) } }
    },
    icon: { color: Tokens.Gray({ value: 11 }), transitionDuration: Tokens.Motion.Fast },
    panel: {
      overflow: Style.Overflow.Hidden,
      fontSize: Tokens.Text({ value: 2 }),
      lineHeight: Style.LineHeight({ value: 1.6 }),
      color: Tokens.Gray({ value: 11 }),
      transitionDuration: Tokens.Motion.Fast,
      states: { starting: { height: Style.Length.Zero }, ending: { height: Style.Length.Zero } }
    }
  },
  variants: { fill: Variant.makeFlag({ root: { maxWidth: Style.Length.NoLimit } }) }
})

import * as Recipe from "@weft/design-system/Recipe"
import * as TokenColor from "@weft/design-system/TokenColor"
import * as Variant from "@weft/design-system/Variant"
import { CollapsibleParts } from "./collapsible.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const CollapsibleRecipe = Recipe.make(CollapsibleParts)({
  base: {
    root: { width: Style.Length.Fill, maxWidth: Tokens.Size("field"), fontFamily: Tokens.Font("body") },
    trigger: {
      display: Style.Display.Flex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Between,
      gap: Tokens.Spacing(2),
      width: Style.Length.Fill,
      paddingBlock: Tokens.Spacing(2),
      paddingInline: Style.Length.Zero,
      fontFamily: Tokens.Font("body"),
      fontSize: Tokens.Text(2),
      fontWeight: Tokens.Weight("medium"),
      color: Tokens.Colors("fg"),
      background: TokenColor.makeAlpha(Tokens.Colors("surface"), 0),
      borderWidth: Style.Length.Zero,
      states: { disabled: { opacity: Style.Opacity({ value: 0.5 }) } }
    },
    icon: { color: Tokens.Colors("fgMuted"), transitionDuration: Tokens.Motion("fast") },
    panel: {
      overflow: Style.Overflow.Hidden,
      fontSize: Tokens.Text(2),
      lineHeight: Style.LineHeight({ value: 1.6 }),
      color: Tokens.Colors("fgMuted"),
      transitionDuration: Tokens.Motion("fast"),
      states: { starting: { height: Style.Length.Zero }, ending: { height: Style.Length.Zero } }
    }
  },
  variants: { fill: Variant.makeFlag({ root: { maxWidth: Style.Length.NoLimit } }) }
})

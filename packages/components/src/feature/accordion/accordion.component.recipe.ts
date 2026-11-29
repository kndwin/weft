import * as Recipe from "@weft/design-system/Recipe"
import * as TokenColor from "@weft/design-system/TokenColor"
import { AccordionParts } from "./accordion.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const AccordionRecipe = Recipe.make(AccordionParts)({
  base: {
    root: { width: Style.Length.Fill, maxWidth: Tokens.Size("content"), fontFamily: Tokens.Font("body") },
    header: { margin: Style.Length.Zero },
    trigger: {
      display: Style.Display.Flex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Between,
      gap: Tokens.Spacing(3),
      width: Style.Length.Fill,
      paddingBlock: Tokens.Spacing(4),
      paddingInline: Style.Length.Zero,
      fontFamily: Tokens.Font("body"),
      fontSize: Tokens.Text(2),
      fontWeight: Tokens.Weight("medium"),
      textAlign: Style.TextAlign.Left,
      color: Tokens.Colors("fg"),
      background: TokenColor.makeAlpha(Tokens.Colors("surface"), 0),
      borderWidth: Style.Length.Zero,
      states: {
        hover: { textDecoration: Style.TextDecoration.Underline },
        disabled: { opacity: Style.Opacity({ value: 0.5 }) }
      }
    },
    icon: { color: Tokens.Colors("fgMuted"), transitionDuration: Tokens.Motion("fast") },
    panel: {
      overflow: Style.Overflow.Hidden,
      transitionDuration: Tokens.Motion("fast"),
      states: { starting: { height: Style.Length.Zero }, ending: { height: Style.Length.Zero } }
    },
    content: {
      paddingBottom: Tokens.Spacing(4),
      fontSize: Tokens.Text(2),
      lineHeight: Style.LineHeight({ value: 1.6 }),
      color: Tokens.Colors("fgMuted")
    }
  }
})

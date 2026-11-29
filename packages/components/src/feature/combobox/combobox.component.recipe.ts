import * as Recipe from "@weft/design-system/Recipe"
import * as TokenColor from "@weft/design-system/TokenColor"
import { ComboboxParts } from "./combobox.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const ComboboxRecipe = Recipe.make(ComboboxParts)({
  base: {
    root: {
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.Column,
      gap: Tokens.Spacing(2),
      width: Style.Length.Fill,
      maxWidth: Tokens.Size("field"),
      fontFamily: Tokens.Font("body")
    },
    label: { fontSize: Tokens.Text(2), fontWeight: Tokens.Weight("medium"), color: Tokens.Colors("fg") },
    group: {
      display: Style.Display.Flex,
      alignItems: Style.Align.Center,
      height: Tokens.Size("control2"),
      background: Tokens.Colors("surface"),
      borderWidth: Tokens.Stroke("border"),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors("border"),
      transitionDuration: Tokens.Motion("fast"),
      states: { focused: { borderColor: Tokens.Colors("ring") }, disabled: { opacity: Style.Opacity({ value: 0.5 }) } }
    },
    input: {
      flexGrow: Style.FlexFactor({ value: 1 }),
      minWidth: Style.Length.Zero,
      height: Style.Length.Fill,
      padding: Style.Length.Zero,
      fontFamily: Tokens.Font("body"),
      fontSize: Tokens.Text(2),
      color: Tokens.Colors("fg"),
      background: TokenColor.makeAlpha(Tokens.Colors("surface"), 0),
      borderWidth: Style.Length.Zero
    },
    button: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Center,
      flexShrink: Style.FlexFactor({ value: 0 }),
      width: Tokens.Size("control2"),
      height: Style.Length.Fill,
      padding: Style.Length.Zero,
      fontSize: Tokens.Text(2),
      color: Tokens.Colors("fgMuted"),
      background: TokenColor.makeAlpha(Tokens.Colors("surface"), 0),
      borderWidth: Style.Length.Zero,
      states: { hover: { color: Tokens.Colors("fg") } }
    },
    positioner: {
      margin: Style.Length.Zero,
      padding: Style.Length.Zero,
      borderWidth: Style.Length.Zero,
      background: TokenColor.makeAlpha(Tokens.Colors("surface"), 0),
      overflow: Style.Overflow.Visible
    },
    popup: {
      maxHeight: Tokens.Size("popup"),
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
    list: { display: Style.Display.Flex, flexDirection: Style.FlexDirection.Column },
    empty: {
      padding: Tokens.Spacing(2),
      color: Tokens.Colors("fgMuted"),
      states: { blank: { display: Style.Display.None } }
    },
    item: {
      display: Style.Display.Flex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Between,
      gap: Tokens.Spacing(2),
      paddingBlock: Tokens.Spacing(2),
      paddingInline: Tokens.Spacing(2),
      states: {
        highlighted: { background: Tokens.Colors("surfaceMuted") },
        selected: { fontWeight: Tokens.Weight("medium") },
        disabled: { opacity: Style.Opacity({ value: 0.5 }) }
      }
    },
    indicator: { color: Tokens.Colors("accent") }
  }
})

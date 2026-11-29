import * as Recipe from "@weft/design-system/Recipe"
import * as TokenColor from "@weft/design-system/TokenColor"
import { CalendarParts } from "./calendar.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const CalendarRecipe = Recipe.make(CalendarParts)({
  base: {
    root: {
      display: Style.Display.InlineFlex,
      flexDirection: Style.FlexDirection.Column,
      gap: Tokens.Spacing(3),
      fontFamily: Tokens.Font("body"),
      fontSize: Tokens.Text(2),
      color: Tokens.Colors("fg"),
      states: { disabled: { opacity: Style.Opacity({ value: 0.6 }) } }
    },
    header: {
      display: Style.Display.Flex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Between,
      gap: Tokens.Spacing(2)
    },
    heading: { margin: Style.Length.Zero, fontSize: Tokens.Text(2), fontWeight: Tokens.Weight("semibold") },
    nav: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Center,
      width: Tokens.Size("control1"),
      height: Tokens.Size("control1"),
      padding: Style.Length.Zero,
      fontSize: Tokens.Text(3),
      color: Tokens.Colors("fgMuted"),
      background: TokenColor.makeAlpha(Tokens.Colors("surface"), 0),
      borderWidth: Tokens.Stroke("border"),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Colors("border"),
      states: {
        hover: { background: Tokens.Colors("surfaceMuted"), color: Tokens.Colors("fg") },
        disabled: { opacity: Style.Opacity({ value: 0.4 }) }
      }
    },
    weekday: {
      padding: Style.Length.Zero,
      paddingBottom: Tokens.Spacing(1),
      fontSize: Tokens.Text(1),
      fontWeight: Tokens.Weight("regular"),
      color: Tokens.Colors("fgMuted")
    },
    cell: { padding: Style.Length.Zero },
    day: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Center,
      width: Tokens.Size("control1"),
      height: Tokens.Size("control1"),
      padding: Style.Length.Zero,
      fontFamily: Tokens.Font("body"),
      fontSize: Tokens.Text(2),
      color: Tokens.Colors("fg"),
      background: TokenColor.makeAlpha(Tokens.Colors("surface"), 0),
      borderWidth: Style.Length.Zero,
      transitionDuration: Tokens.Motion("fast"),
      states: {
        hover: { background: Tokens.Colors("surfaceMuted") },
        today: { fontWeight: Tokens.Weight("semibold"), color: Tokens.Colors("accent") },
        outside: { color: Tokens.Colors("fgMuted"), opacity: Style.Opacity({ value: 0.6 }) },
        inRange: { background: Tokens.Colors("surfaceMuted") },
        selected: { background: Tokens.Colors("accent"), color: Tokens.Colors("accentFg") },
        rangeStart: { background: Tokens.Colors("accent"), color: Tokens.Colors("accentFg") },
        rangeEnd: { background: Tokens.Colors("accent"), color: Tokens.Colors("accentFg") },
        unavailable: { color: Tokens.Colors("fgMuted") },
        disabled: { opacity: Style.Opacity({ value: 0.4 }) }
      }
    }
  }
})

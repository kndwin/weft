import * as Recipe from "@weft/design-system/Recipe"
import * as TokenColor from "@weft/design-system/TokenColor"
import { CalendarParts } from "./calendar.parts.constant.ts"
import * as Style from "@weft/design-system/Style"
import * as Tokens from "../../platform/token/contract.token.ts"

export const CalendarBaseRecipe = Recipe.make(CalendarParts)({
  base: {
    root: {
      display: Style.Display.InlineFlex,
      flexDirection: Style.FlexDirection.Column,
      gap: Tokens.Spacing({ value: 3 }),
      fontFamily: Tokens.Font({ value: "body" }),
      fontSize: Tokens.Text({ value: 2 }),
      color: Tokens.Gray({ value: 12 }),
      states: { disabled: { opacity: Style.Opacity({ value: 0.6 }) } }
    },
    header: {
      display: Style.Display.Flex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Between,
      gap: Tokens.Spacing({ value: 2 })
    },
    heading: {
      margin: Style.Length.Zero,
      fontSize: Tokens.Text({ value: 2 }),
      fontWeight: Tokens.Weight({ value: "semibold" })
    },
    nav: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Center,
      width: Tokens.Size({ value: "control1" }),
      height: Tokens.Size({ value: "control1" }),
      padding: Style.Length.Zero,
      fontSize: Tokens.Text({ value: 3 }),
      color: Tokens.Gray({ value: 11 }),
      background: TokenColor.makeAlpha({ color: Tokens.Gray({ value: 1 }), percent: 0 }),
      borderWidth: Tokens.Stroke({ value: "border" }),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Gray({ value: 6 }),
      states: {
        hover: { background: Tokens.Gray({ value: 3 }), color: Tokens.Gray({ value: 12 }) },
        disabled: { opacity: Style.Opacity({ value: 0.4 }) }
      }
    },
    weekday: {
      padding: Style.Length.Zero,
      paddingBottom: Tokens.Spacing({ value: 1 }),
      fontSize: Tokens.Text({ value: 1 }),
      fontWeight: Tokens.Weight({ value: "regular" }),
      color: Tokens.Gray({ value: 11 })
    },
    cell: { padding: Style.Length.Zero },
    day: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Center,
      width: Tokens.Size({ value: "control1" }),
      height: Tokens.Size({ value: "control1" }),
      padding: Style.Length.Zero,
      fontFamily: Tokens.Font({ value: "body" }),
      fontSize: Tokens.Text({ value: 2 }),
      color: Tokens.Gray({ value: 12 }),
      background: TokenColor.makeAlpha({ color: Tokens.Gray({ value: 1 }), percent: 0 }),
      borderWidth: Style.Length.Zero,
      transitionDuration: Tokens.Motion({ value: "fast" }),
      states: {
        hover: { background: Tokens.Gray({ value: 3 }) },
        today: { fontWeight: Tokens.Weight({ value: "semibold" }), color: Tokens.Accent({ value: 9 }) },
        outside: { color: Tokens.Gray({ value: 11 }), opacity: Style.Opacity({ value: 0.6 }) },
        inRange: { background: Tokens.Gray({ value: 3 }) },
        selected: { background: Tokens.Accent({ value: 9 }), color: Tokens.Accent({ value: "contrast" }) },
        rangeStart: { background: Tokens.Accent({ value: 9 }), color: Tokens.Accent({ value: "contrast" }) },
        rangeEnd: { background: Tokens.Accent({ value: 9 }), color: Tokens.Accent({ value: "contrast" }) },
        unavailable: { color: Tokens.Gray({ value: 11 }) },
        disabled: { opacity: Style.Opacity({ value: 0.4 }) }
      }
    }
  }
})

import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as TokenColor from "@weft/design-system/token-color"
import * as Native from "@weft/engine-native/native"
import * as Tokens from "../../platform/token/contract.token.ts"
import { CalendarBaseRecipe } from "./calendar.component.recipe.ts"

export const CalendarNativeRecipe = Recipe.makeOverride(
  CalendarBaseRecipe,
  Native.Target
)({
  base: {
    root: {
      padding: Tokens.Spacing({ value: 3 }),
      background: Tokens.Gray({ value: 1 }),
      borderWidth: Tokens.Stroke.Border,
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Gray({ value: 4 }),
      borderRadius: Tokens.Radius.Container,
      borderCurve: Native.BorderCurve.Continuous
    },
    header: { paddingInline: Tokens.Spacing({ value: 1 }) },
    heading: { fontSize: Tokens.Text({ value: 3 }) },
    nav: {
      borderWidth: Style.Length.Zero,
      borderRadius: Tokens.Radius.Full,
      color: Tokens.Accent({ value: 9 }),
      fontSize: Tokens.Text({ value: 4 }),
      background: TokenColor.makeAlpha({ color: Tokens.Gray({ value: 1 }), percent: 0 })
    },
    weekday: {
      textTransform: Style.TextTransform.Uppercase,
      fontWeight: Tokens.Weight.Semibold,
      color: Tokens.Gray({ value: 10 })
    },
    day: {
      width: Tokens.Size.Control2,
      height: Tokens.Size.Control2,
      borderRadius: Tokens.Radius.Full,
      fontSize: Tokens.Text({ value: 3 }),
      states: { selected: { fontWeight: Tokens.Weight.Semibold } }
    }
  }
})

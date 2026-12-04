import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as Native from "@weft/engine-native/native"
import { CheckboxNativeRecipe as CheckboxBase } from "@weft/components/checkbox-native-recipe"
import { Tokens } from "@weft/components/tokens"

export const CheckboxNativeRecipe = Recipe.makeForTheme(
  CheckboxBase,
  "posthog",
  Native.Target
)({
  base: {
    root: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      gap: Tokens.Spacing({ value: 2 }),
      fontFamily: Tokens.Font.Body,
      fontSize: Tokens.Text({ value: 2 }),
      color: Tokens.Gray({ value: 12 })
    },
    box: {
      flexShrink: Style.FlexFactor({ value: 0 }),
      width: Tokens.Size.Check,
      height: Tokens.Size.Check,
      padding: Style.Length.Zero,
      color: Tokens.Gray({ value: 12 }),
      background: Tokens.Gray({ value: 1 }),
      borderWidth: Style.Length.Px({ value: 1.5 }),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Gray({ value: 8 }),
      transitionDuration: Tokens.Motion.Fast,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Center,
      borderRadius: Style.Length.Px({ value: 4 }),
      borderCurve: Native.BorderCurve.Continuous,
      states: {
        checked: { background: Tokens.Accent({ value: 9 }), borderColor: Tokens.Accent({ value: 9 }) },
        indeterminate: { background: Tokens.Accent({ value: 9 }), borderColor: Tokens.Accent({ value: 9 }) },
        disabled: { opacity: Style.Opacity({ value: 0.5 }) }
      }
    },
    indicator: {
      display: Style.Display.None,
      width: Style.Length.Fill,
      height: Style.Length.Fill,
      color: Tokens.Gray({ value: 12 }),
      fontSize: Tokens.Text({ value: 1 }),
      fontWeight: Tokens.Weight.Semibold,
      states: { checked: { display: Style.Display.Block }, indeterminate: { display: Style.Display.Block } }
    }
  }
})

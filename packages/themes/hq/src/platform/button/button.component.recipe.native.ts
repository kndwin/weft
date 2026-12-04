import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as TokenColor from "@weft/design-system/token-color"
import * as Native from "@weft/engine-native/native"
import { ButtonNativeRecipe as ButtonBase } from "@weft/components/button-native-recipe"
import { Tokens } from "@weft/components/tokens"

const clear = TokenColor.makeAlpha({ color: Tokens.Gray({ value: 12 }), percent: 0 })

export const ButtonNativeRecipe = Recipe.makeForTheme(
  ButtonBase,
  "hq",
  Native.Target
)({
  base: {
    root: {
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.Row,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Center,
      gap: Tokens.Spacing({ value: 2 }),
      fontFamily: Tokens.Font.Body,
      fontSize: Tokens.Text({ value: 2 }),
      fontWeight: Tokens.Weight.Regular,
      textTransform: Style.TextTransform.Uppercase,
      borderStyle: Style.BorderStyle.Solid,
      borderWidth: Style.Length.Px({ value: 1 }),
      borderRadius: Style.Length.Px({ value: 0 }),
      borderCurve: Native.BorderCurve.Continuous,
      states: { disabled: { opacity: Style.Opacity({ value: 0.5 }) } }
    }
  },
  variants: {
    tone: {
      primary: {
        root: {
          background: Tokens.Gray({ value: 12 }),
          color: Tokens.Gray({ value: 1 }),
          borderColor: Tokens.Gray({ value: 12 }),
          states: { active: { background: Tokens.Gray({ value: 11 }), borderColor: Tokens.Gray({ value: 11 }) } }
        }
      },
      neutral: {
        root: {
          background: clear,
          color: Tokens.Gray({ value: 12 }),
          borderColor: Tokens.Gray({ value: 8 }),
          states: {
            active: { background: Tokens.Gray({ value: 3 }), borderColor: Tokens.Gray({ value: 8 }) },
            pressed: { background: Tokens.Accent({ value: 3 }), color: Tokens.Accent({ value: 11 }) },
            current: { background: Tokens.Accent({ value: 3 }), color: Tokens.Accent({ value: 11 }) }
          }
        }
      },
      danger: {
        root: {
          background: Tokens.Danger({ value: 9 }),
          color: Tokens.Danger.Contrast,
          borderColor: Tokens.Danger({ value: 9 })
        }
      },
      ghost: {
        root: {
          background: clear,
          color: Tokens.Gray({ value: 11 }),
          borderColor: clear,
          states: {
            active: { background: Tokens.Gray({ value: 3 }), color: Tokens.Gray({ value: 12 }) },
            pressed: { background: Tokens.Accent({ value: 3 }), color: Tokens.Accent({ value: 11 }) },
            current: { background: Tokens.Accent({ value: 3 }), color: Tokens.Accent({ value: 11 }) }
          }
        }
      }
    },
    fill: { true: { root: { width: Style.Length.Fill, justifyContent: Style.Justify.Start } } },
    size: {
      1: { root: { height: Style.Length.Px({ value: 32 }), paddingInline: Style.Length.Px({ value: 12 }) } },
      2: { root: { height: Style.Length.Px({ value: 36 }), paddingInline: Style.Length.Px({ value: 16 }) } }
    }
  }
})

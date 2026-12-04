import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as TokenColor from "@weft/design-system/token-color"
import * as Tui from "@weft/engine-tui/tui"
import { ButtonTuiRecipe as ButtonBase } from "@weft/components/button-tui-recipe"
import { Tokens } from "@weft/components/tokens"

const clear = TokenColor.makeAlpha({ color: Tokens.Gray({ value: 12 }), percent: 0 })

export const ButtonTuiRecipe = Recipe.makeForTheme(
  ButtonBase,
  "wispr-flow",
  Tui.Target
)({
  base: {
    root: {
      display: Style.Display.Flex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Center,
      gap: Tokens.Spacing({ value: 2 }),
      borderWidth: Tokens.Stroke.Border,
      border: Tui.Border.Double,
      attributes: [Tui.Attribute.Bold],
      states: { focusVisible: { attributes: [Tui.Attribute.Bold, Tui.Attribute.Underline] } }
    }
  },
  variants: {
    tone: {
      primary: {
        root: {
          border: Tui.Border.Half,
          background: Tokens.Accent({ value: 4 }),
          color: Tokens.Gray({ value: 12 }),
          borderColor: Tokens.Gray({ value: 12 })
        }
      },
      neutral: {
        root: {
          background: Tokens.Gray({ value: 1 }),
          color: Tokens.Gray({ value: 12 }),
          borderColor: Tokens.Gray({ value: 12 }),
          states: {
            pressed: { background: Tokens.Accent({ value: 3 }), color: Tokens.Accent({ value: 11 }) },
            current: { background: Tokens.Accent({ value: 3 }), color: Tokens.Accent({ value: 11 }) }
          }
        }
      },
      danger: {
        root: {
          border: Tui.Border.Half,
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
            pressed: { background: Tokens.Accent({ value: 3 }), color: Tokens.Accent({ value: 11 }) },
            current: { background: Tokens.Accent({ value: 3 }), color: Tokens.Accent({ value: 11 }) }
          }
        }
      }
    },
    fill: { true: { root: { width: Style.Length.Fill, justifyContent: Style.Justify.Start } } },
    size: {
      1: { root: { height: Tokens.Size.Control1, paddingInline: Tokens.Spacing({ value: 3 }) } },
      2: { root: { height: Tokens.Size.Control2, paddingInline: Tokens.Spacing({ value: 4 }) } }
    }
  }
})

import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as TokenColor from "@weft/design-system/token-color"
import * as Web from "@weft/engine-html-css/web"
import { ButtonWebRecipe as ButtonBase } from "@weft/components/button-web-recipe"
import { Tokens } from "@weft/components/tokens"

const clear = TokenColor.makeAlpha({ color: Tokens.Gray({ value: 12 }), percent: 0 })

export const ButtonWebRecipe = Recipe.makeForTheme(
  ButtonBase,
  "lovable",
  Web.Target
)({
  base: {
    root: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Center,
      gap: Tokens.Spacing({ value: 2 }),
      boxSizing: Web.BoxSizing.BorderBox,
      fontFamily: Tokens.Font.Body,
      fontSize: Tokens.Text({ value: 2 }),
      fontWeight: Tokens.Weight.Regular,
      whiteSpace: Style.WhiteSpace.NoWrap,
      textDecoration: Style.TextDecoration.None,
      borderStyle: Style.BorderStyle.Solid,
      borderWidth: Style.Length.Px({ value: 1 }),
      borderRadius: Style.Length.Px({ value: 6 }),
      cursor: Web.Cursor.Pointer,
      transitionProperty: Web.TransitionProperty({
        value: ["transform", "background-color", "border-color", "color", "opacity"]
      }),
      transitionDuration: Tokens.Motion.Fast,
      states: {
        active: { opacity: Style.Opacity({ value: 0.8 }) },
        disabled: { opacity: Style.Opacity({ value: 0.5 }), cursor: Web.Cursor.NotAllowed },
        focusVisible: {
          outlineStyle: Web.OutlineStyle.Solid,
          outlineWidth: Tokens.Stroke.Focus,
          outlineOffset: Tokens.Stroke.FocusOffset,
          outlineColor: Tokens.Accent({ value: 8 })
        }
      }
    }
  },
  variants: {
    tone: {
      primary: {
        root: {
          boxShadow: Tokens.Shadow.Control,
          background: Tokens.Gray({ value: 12 }),
          color: Tokens.Gray({ value: 1 }),
          borderColor: Tokens.Gray({ value: 12 }),
          states: { hover: { background: Tokens.Gray({ value: 11 }), borderColor: Tokens.Gray({ value: 11 }) } }
        }
      },
      neutral: {
        root: {
          background: clear,
          color: Tokens.Gray({ value: 12 }),
          borderColor: Tokens.Gray({ value: 8 }),
          states: {
            hover: { background: Tokens.Gray({ value: 2 }), borderColor: Tokens.Gray({ value: 8 }) },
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
            hover: { background: Tokens.Gray({ value: 3 }), color: Tokens.Gray({ value: 12 }) },
            pressed: { background: Tokens.Accent({ value: 3 }), color: Tokens.Accent({ value: 11 }) },
            current: { background: Tokens.Accent({ value: 3 }), color: Tokens.Accent({ value: 11 }) }
          }
        }
      }
    },
    fill: { true: { root: { width: Style.Length.Fill, justifyContent: Style.Justify.Start } } },
    size: {
      1: { root: { height: Style.Length.Px({ value: 32 }), paddingInline: Style.Length.Px({ value: 12 }) } },
      2: { root: { height: Style.Length.Px({ value: 40 }), paddingInline: Style.Length.Px({ value: 16 }) } }
    }
  }
})

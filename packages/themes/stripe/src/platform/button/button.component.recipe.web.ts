import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as TokenColor from "@weft/design-system/token-color"
import * as Web from "@weft/engine-html-css/web"
import { ButtonWebRecipe as ButtonBase } from "@weft/components/button-web-recipe"
import { Tokens } from "@weft/components/tokens"

const none = Style.Length.Px({ value: 0 })
const lift = Web.TranslateY({ value: Style.Length.Px({ value: -1 }) })
const clear = TokenColor.makeAlpha({ color: Tokens.Gray({ value: 12 }), percent: 0 })

export const ButtonWebRecipe = Recipe.makeForTheme(
  ButtonBase,
  "stripe",
  Web.Target
)({
  base: {
    root: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Center,
      gap: Tokens.Spacing({ value: 1 }),
      boxSizing: Web.BoxSizing.BorderBox,
      fontFamily: Tokens.Font.Body,
      fontSize: Tokens.Text({ value: 2 }),
      fontWeight: Tokens.Weight.Semibold,
      whiteSpace: Style.WhiteSpace.NoWrap,
      textDecoration: Style.TextDecoration.None,
      borderStyle: Style.BorderStyle.Solid,
      borderWidth: none,
      borderColor: clear,
      borderRadius: Tokens.Radius.Full,
      cursor: Web.Cursor.Pointer,
      transitionProperty: Web.TransitionProperty({ value: ["transform", "box-shadow", "opacity"] }),
      transitionDuration: Tokens.Motion.Fast,
      states: {
        hover: { transform: lift, boxShadow: Tokens.Shadow.Overlay },
        active: { transform: Web.TranslateY({ value: none }), boxShadow: Tokens.Shadow.Control },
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
          backgroundImage: Web.LinearGradient({
            direction: "to bottom",
            stops: [Tokens.Accent({ value: 9 }), Tokens.Accent({ value: 10 })]
          }),
          color: Tokens.Accent.Contrast,
          boxShadow: Tokens.Shadow.Control
        }
      },
      neutral: {
        root: {
          background: Tokens.Gray({ value: 1 }),
          color: Tokens.Gray({ value: 12 }),
          boxShadow: Tokens.Shadow.Control,
          states: {
            pressed: { background: Tokens.Accent({ value: 3 }), color: Tokens.Accent({ value: 11 }) },
            current: { background: Tokens.Accent({ value: 3 }), color: Tokens.Accent({ value: 11 }) }
          }
        }
      },
      danger: {
        root: {
          background: Tokens.Danger({ value: 9 }),
          color: Tokens.Danger.Contrast,
          boxShadow: Tokens.Shadow.Control
        }
      },
      ghost: {
        root: {
          background: clear,
          color: Tokens.Gray({ value: 11 }),
          states: {
            hover: {
              background: Tokens.Gray({ value: 3 }),
              color: Tokens.Gray({ value: 12 }),
              boxShadow: Web.BoxShadow.None
            },
            pressed: { background: Tokens.Accent({ value: 3 }), color: Tokens.Accent({ value: 11 }) },
            current: { background: Tokens.Accent({ value: 3 }), color: Tokens.Accent({ value: 11 }) }
          }
        }
      }
    },
    fill: { true: { root: { width: Style.Length.Fill, justifyContent: Style.Justify.Start } } },
    size: {
      1: { root: { height: Tokens.Size.Control1, paddingInline: Tokens.Spacing({ value: 3 }) } },
      2: { root: { height: Tokens.Size.Control2, paddingInline: Tokens.Spacing({ value: 6 }) } }
    }
  }
})

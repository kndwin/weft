import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as TokenColor from "@weft/design-system/token-color"
import * as Web from "@weft/engine-html-css/web"
import { ButtonWebRecipe as ButtonBase } from "@weft/components/button-web-recipe"
import { Tokens } from "@weft/components/tokens"

const edge = Style.Length.Px({ value: 1.5 })
const ledge = Style.Length.Px({ value: 4 })
const raised = Style.Length.Px({ value: 5 })
const lift = Web.TranslateY({ value: Style.Length.Px({ value: -1 }) })
const press = Web.TranslateY({ value: Style.Length.Px({ value: 2.5 }) })

export const ButtonWebRecipe = Recipe.makeForTheme(
  ButtonBase,
  "posthog",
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
      fontWeight: Tokens.Weight.Semibold,
      whiteSpace: Style.WhiteSpace.NoWrap,
      textDecoration: Style.TextDecoration.None,
      borderStyle: Style.BorderStyle.Solid,
      borderWidth: edge,
      borderBottomWidth: ledge,
      borderColor: Tokens.Accent({ value: 11 }),
      borderRadius: Tokens.Radius.Control,
      cursor: Web.Cursor.Pointer,
      transitionProperty: Web.TransitionProperty({ value: ["transform", "background-color", "color"] }),
      transitionDuration: Tokens.Motion.Fast,
      states: {
        hover: { transform: lift, borderBottomWidth: raised },
        active: { transform: press, borderBottomWidth: edge },
        disabled: { opacity: Style.Opacity({ value: 0.5 }), cursor: Web.Cursor.NotAllowed, transform: press },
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
      primary: { root: { background: Tokens.Accent({ value: 9 }), color: Tokens.Accent.Contrast } },
      neutral: {
        root: {
          background: Tokens.Gray({ value: 1 }),
          color: Tokens.Gray({ value: 12 }),
          states: {
            pressed: { background: Tokens.Accent({ value: 4 }), transform: press, borderBottomWidth: edge },
            current: { background: Tokens.Accent({ value: 4 }) }
          }
        }
      },
      danger: { root: { background: Tokens.Danger({ value: 9 }), color: Tokens.Danger.Contrast } },
      ghost: {
        root: {
          background: TokenColor.makeAlpha({ color: Tokens.Gray({ value: 12 }), percent: 0 }),
          color: Tokens.Gray({ value: 11 }),
          borderColor: TokenColor.makeAlpha({ color: Tokens.Gray({ value: 12 }), percent: 0 }),
          borderBottomWidth: edge,
          states: {
            hover: { background: Tokens.Gray({ value: 4 }), color: Tokens.Gray({ value: 12 }), transform: lift },
            pressed: { background: Tokens.Gray({ value: 4 }), color: Tokens.Gray({ value: 12 }) },
            current: { background: Tokens.Gray({ value: 4 }), color: Tokens.Gray({ value: 12 }) }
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

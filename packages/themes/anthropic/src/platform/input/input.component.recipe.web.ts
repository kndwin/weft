import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as Web from "@weft/engine-html-css/web"
import { InputWebRecipe as InputBase } from "@weft/components/input-web-recipe"
import { Tokens } from "@weft/components/tokens"

export const InputWebRecipe = Recipe.makeForTheme(
  InputBase,
  "anthropic",
  Web.Target
)({
  base: {
    root: {
      width: Style.Length.Fill,
      minWidth: Style.Length.Zero,
      fontFamily: Tokens.Font.Body,
      fontSize: Tokens.Text({ value: 2 }),
      color: Tokens.Gray({ value: 12 }),
      background: Tokens.Gray({ value: 1 }),
      borderWidth: Style.Length.Px({ value: 1 }),
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Gray({ value: 6 }),
      paddingInline: Tokens.Spacing({ value: 3 }),
      transitionDuration: Tokens.Motion.Fast,
      boxSizing: Web.BoxSizing.BorderBox,
      borderRadius: Style.Length.Px({ value: 8 }),
      transitionProperty: Web.TransitionProperty({ value: ["border-color", "box-shadow"] }),
      states: {
        hover: { borderColor: Tokens.Gray({ value: 8 }) },
        focusVisible: {
          outlineStyle: Web.OutlineStyle.Solid,
          outlineWidth: Tokens.Stroke.Focus,
          outlineOffset: Tokens.Stroke.FocusOffset,
          outlineColor: Tokens.Accent({ value: 8 })
        },
        invalid: { borderColor: Tokens.Danger({ value: 9 }) },
        disabled: { opacity: Style.Opacity({ value: 0.5 }), cursor: Web.Cursor.NotAllowed }
      }
    }
  },
  variants: {
    size: {
      1: { root: { height: Style.Length.Px({ value: 28 }) } },
      2: { root: { height: Style.Length.Px({ value: 36 }) } }
    }
  }
})

import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as Web from "@weft/engine-html-css/web"
import { CheckboxWebRecipe as CheckboxBase } from "@weft/components/checkbox-web-recipe"
import { Tokens } from "@weft/components/tokens"

export const CheckboxWebRecipe = Recipe.makeForTheme(
  CheckboxBase,
  "posthog",
  Web.Target
)({
  base: {
    root: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      gap: Tokens.Spacing({ value: 2 }),
      fontFamily: Tokens.Font.Body,
      fontSize: Tokens.Text({ value: 2 }),
      color: Tokens.Gray({ value: 12 }),
      cursor: Web.Cursor.Pointer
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
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Center,
      borderRadius: Style.Length.Px({ value: 4 }),
      cursor: Web.Cursor.Pointer,
      transitionProperty: Web.TransitionProperty({ value: ["background-color", "border-color"] }),
      states: {
        hover: { borderColor: Tokens.Gray({ value: 11 }) },
        checked: { background: Tokens.Accent({ value: 9 }), borderColor: Tokens.Accent({ value: 9 }) },
        indeterminate: { background: Tokens.Accent({ value: 9 }), borderColor: Tokens.Accent({ value: 9 }) },
        focusVisible: {
          outlineStyle: Web.OutlineStyle.Solid,
          outlineWidth: Tokens.Stroke.Focus,
          outlineOffset: Tokens.Stroke.FocusOffset,
          outlineColor: Tokens.Accent({ value: 8 })
        },
        disabled: { opacity: Style.Opacity({ value: 0.5 }), cursor: Web.Cursor.NotAllowed }
      }
    },
    indicator: {
      display: Style.Display.None,
      width: Style.Length.Fill,
      height: Style.Length.Fill,
      states: { checked: { display: Style.Display.Flex }, indeterminate: { display: Style.Display.Flex } }
    }
  }
})

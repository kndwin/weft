import * as Web from "@weft/engine-html-css/web"
import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as Tokens from "../../platform/token/contract.token.ts"
import { CheckboxBaseRecipe } from "./checkbox.component.recipe.ts"

export const CheckboxWebRecipe = Recipe.makeOverride(
  CheckboxBaseRecipe,
  Web.Target
)({
  base: {
    root: { cursor: Web.Cursor.Pointer },
    box: {
      display: Style.Display.InlineFlex,
      alignItems: Style.Align.Center,
      justifyContent: Style.Justify.Center,
      borderRadius: Tokens.Radius.Check,
      cursor: Web.Cursor.Pointer,
      transitionProperty: Web.TransitionProperty({ value: ["background-color", "border-color"] }),
      states: {
        focusVisible: {
          outlineStyle: Web.OutlineStyle.Solid,
          outlineWidth: Tokens.Stroke.Focus,
          outlineOffset: Tokens.Stroke.FocusOffset,
          outlineColor: Tokens.Accent({ value: 8 })
        },
        disabled: { cursor: Web.Cursor.NotAllowed }
      }
    },
    indicator: {
      states: { checked: { display: Style.Display.Flex }, indeterminate: { display: Style.Display.Flex } }
    }
  }
})

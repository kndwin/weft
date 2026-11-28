import * as Recipe from "@weft/design-system/Recipe"
import * as Tui from "@weft/engine-tui/Tui"
import { ButtonStyle } from "./button.component.style.ts"

export const ButtonTuiStyle = Recipe.makeOverride(
  ButtonStyle,
  Tui.Target
)({
  base: { root: { border: Tui.Border.Rounded, states: { focusVisible: { attributes: [Tui.Attribute.Bold] } } } },
  variants: { tone: { ghost: { root: { border: Tui.Border.Single } } } }
})

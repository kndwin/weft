import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as Tui from "@weft/engine-tui/tui"
import * as Tokens from "../../platform/token/contract.token.ts"
import { SliderBaseRecipe } from "./slider.component.recipe.ts"

export const SliderTuiRecipe = Recipe.makeOverride(
  SliderBaseRecipe,
  Tui.Target
)({
  base: {
    root: { color: Tokens.Gray({ value: 12 }) },
    control: { color: Tokens.Gray({ value: 11 }) },
    track: { background: Tokens.Gray({ value: 7 }) },
    thumb: { borderWidth: Style.Length.Zero, color: Tokens.Accent({ value: 9 }) }
  }
})

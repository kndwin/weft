import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as Tui from "@weft/engine-tui/tui"
import * as Tokens from "../../platform/token/contract.token.ts"
import { ProgressBaseRecipe } from "./progress.component.recipe.ts"

export const ProgressTuiRecipe = Recipe.makeOverride(
  ProgressBaseRecipe,
  Tui.Target
)({
  base: {
    root: { width: Style.Length.Fill },
    label: { attributes: [Tui.Attribute.Bold] },
    track: { background: Tokens.Gray({ value: 6 }) }
  }
})

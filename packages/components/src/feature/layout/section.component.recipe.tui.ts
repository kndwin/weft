import * as Recipe from "@weft/design-system/recipe"
import * as Tui from "@weft/engine-tui/tui"
import * as Tokens from "../../platform/token/contract.token.ts"
import { SectionBaseRecipe } from "./section.component.recipe.ts"

export const SectionTuiRecipe = Recipe.makeOverride(
  SectionBaseRecipe,
  Tui.Target
)({
  variants: {
    pad: {
      "3": { root: { paddingBlock: Tokens.Spacing({ value: 1 }) } },
      "4": { root: { paddingBlock: Tokens.Spacing({ value: 2 }) } },
      "6": { root: { paddingBlock: Tokens.Spacing({ value: 2 }) } },
      "8": { root: { paddingBlock: Tokens.Spacing({ value: 4 }) } },
      "12": { root: { paddingBlock: Tokens.Spacing({ value: 6 }) } }
    },
    surface: { card: { root: { border: Tui.Border.Rounded } } }
  }
})

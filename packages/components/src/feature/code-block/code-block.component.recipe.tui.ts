import * as Recipe from "@weft/design-system/Recipe"
import * as Style from "@weft/design-system/Style"
import * as Tui from "@weft/engine-tui/Tui"
import * as Tokens from "../../platform/token/contract.token.ts"
import { CodeBlockBaseRecipe } from "./code-block.component.recipe.ts"

export const CodeBlockTuiRecipe = Recipe.makeOverride(
  CodeBlockBaseRecipe,
  Tui.Target
)({
  base: {
    root: { border: Tui.Border.Rounded, width: Style.Length.Fill },
    header: { paddingInline: Tokens.Spacing({ value: 2 }) },
    content: { paddingBlock: Tokens.Spacing({ value: 1 }) },
    line: { paddingInline: Tokens.Spacing({ value: 3 }) },
    lineNumber: { attributes: [Tui.Attribute.Dim] }
  },
  variants: {
    size: { 1: { content: { paddingBlock: Tokens.Spacing({ value: 1 }) } } }
  }
})

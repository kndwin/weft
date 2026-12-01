import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as Tui from "@weft/engine-tui/tui"
import * as Tokens from "../../platform/token/contract.token.ts"
import { FileDropBaseRecipe } from "./file-drop.component.recipe.ts"

export const FileDropTuiRecipe = Recipe.makeOverride(
  FileDropBaseRecipe,
  Tui.Target
)({
  base: {
    root: {
      maxWidth: Style.Length.Fill,
      paddingInline: Tokens.Spacing({ value: 4 }),
      paddingBlock: Tokens.Spacing({ value: 2 })
    },
    label: { attributes: [Tui.Attribute.Bold] },
    trigger: {
      border: Tui.Border.Half,
      paddingInline: Tokens.Spacing({ value: 4 }),
      background: Tokens.Gray({ value: 4 }),
      states: { focusVisible: { background: Tokens.Accent({ value: 9 }), color: Tokens.Accent.Contrast } }
    }
  }
})

import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as Native from "@weft/engine-native/native"
import * as Tokens from "../../platform/token/contract.token.ts"
import { FileDropBaseRecipe } from "./file-drop.component.recipe.ts"

export const FileDropNativeRecipe = Recipe.makeOverride(
  FileDropBaseRecipe,
  Native.Target
)({
  base: {
    root: {
      padding: Tokens.Spacing({ value: 6 }),
      borderRadius: Tokens.Radius.Container,
      borderCurve: Native.BorderCurve.Continuous
    },
    trigger: {
      justifyContent: Style.Justify.Center,
      borderRadius: Tokens.Radius.Control,
      borderCurve: Native.BorderCurve.Continuous
    },
    hint: { textAlign: Style.TextAlign.Center }
  }
})

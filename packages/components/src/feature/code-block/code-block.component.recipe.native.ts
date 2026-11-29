import * as Recipe from "@weft/design-system/Recipe"
import * as Style from "@weft/design-system/Style"
import * as Native from "@weft/engine-native/Native"
import * as Tokens from "../../platform/token/contract.token.ts"
import { CodeBlockBaseRecipe } from "./code-block.component.recipe.ts"

export const CodeBlockNativeRecipe = Recipe.makeOverride(
  CodeBlockBaseRecipe,
  Native.Target
)({
  base: {
    root: { borderRadius: Tokens.Radius.Container, borderCurve: Native.BorderCurve.Continuous },
    header: {
      flexDirection: Style.FlexDirection.Row,
      background: Tokens.Gray({ value: 3 })
    },
    copy: { borderRadius: Tokens.Radius.Control, borderCurve: Native.BorderCurve.Continuous },
    content: { overflow: Style.Overflow.Hidden, paddingBlock: Tokens.Spacing({ value: 3 }) },
    line: { flexDirection: Style.FlexDirection.Row, paddingInline: Tokens.Spacing({ value: 3 }) },
    lineNumber: { minWidth: Tokens.Spacing({ value: 4 }), marginRight: Tokens.Spacing({ value: 3 }) }
  },
  variants: {
    size: { 2: { content: { fontSize: Tokens.Text({ value: 1 }) } } }
  }
})

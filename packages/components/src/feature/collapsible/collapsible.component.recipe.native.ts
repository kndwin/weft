import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as Native from "@weft/engine-native/native"
import * as Tokens from "../../platform/token/contract.token.ts"
import { CollapsibleBaseRecipe } from "./collapsible.component.recipe.ts"

export const CollapsibleNativeRecipe = Recipe.makeOverride(
  CollapsibleBaseRecipe,
  Native.Target
)({
  base: {
    root: {
      overflow: Style.Overflow.Hidden,
      paddingInline: Tokens.Spacing({ value: 4 }),
      background: Tokens.Gray({ value: 2 }),
      borderWidth: Tokens.Stroke.Border,
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Gray({ value: 6 }),
      borderRadius: Tokens.Radius.Container,
      borderCurve: Native.BorderCurve.Continuous
    },
    trigger: { flexDirection: Style.FlexDirection.Row, paddingBlock: Tokens.Spacing({ value: 3 }) },
    icon: { fontSize: Tokens.Text({ value: 3 }) },
    panel: { paddingBottom: Tokens.Spacing({ value: 3 }) }
  }
})

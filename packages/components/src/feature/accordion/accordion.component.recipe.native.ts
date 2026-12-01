import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as Native from "@weft/engine-native/native"
import * as Tokens from "../../platform/token/contract.token.ts"
import { AccordionBaseRecipe } from "./accordion.component.recipe.ts"

export const AccordionNativeRecipe = Recipe.makeOverride(
  AccordionBaseRecipe,
  Native.Target
)({
  base: {
    root: {
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.Column,
      gap: Tokens.Stroke.Border,
      overflow: Style.Overflow.Hidden,
      background: Tokens.Gray({ value: 6 }),
      borderWidth: Tokens.Stroke.Border,
      borderStyle: Style.BorderStyle.Solid,
      borderColor: Tokens.Gray({ value: 6 }),
      borderRadius: Tokens.Radius.Container,
      borderCurve: Native.BorderCurve.Continuous
    },
    item: { background: Tokens.Gray({ value: 2 }) },
    trigger: {
      flexDirection: Style.FlexDirection.Row,
      paddingInline: Tokens.Spacing({ value: 4 }),
      paddingBlock: Tokens.Spacing({ value: 3 })
    },
    icon: { fontSize: Tokens.Text({ value: 3 }) },
    content: { paddingInline: Tokens.Spacing({ value: 4 }), paddingBottom: Tokens.Spacing({ value: 3 }) }
  }
})

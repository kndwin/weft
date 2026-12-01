import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as Native from "@weft/engine-native/native"
import * as Tokens from "../../platform/token/contract.token.ts"
import { NavigationMenuBaseRecipe } from "./navigation-menu.component.recipe.ts"

export const NavigationMenuNativeRecipe = Recipe.makeOverride(
  NavigationMenuBaseRecipe,
  Native.Target
)({
  base: {
    list: { flexWrap: Style.FlexWrap.Wrap },
    link: { borderRadius: Tokens.Radius.Control, borderCurve: Native.BorderCurve.Continuous }
  }
})

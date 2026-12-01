import type * as Recipe from "@weft/design-system/Recipe"
import type { Look } from "@weft/design-system/ResolveSchema"
import { getNativeStyles } from "@weft/engine-native/Styles"
import * as RN from "react-native"
import { TextNativeRecipe } from "./text.component.recipe.native.ts"

export const TextReactNative = ({
  look,
  children,
  ...props
}: Recipe.Props<typeof TextNativeRecipe> & { readonly look: Look; readonly children: string }) => {
  const { root } = getNativeStyles({ recipe: TextNativeRecipe, ...look, props })
  return <RN.Text style={root.text as RN.TextStyle}>{children}</RN.Text>
}

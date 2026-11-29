import type * as UiNative from "@effect/ui-native/Native"
import type * as Recipe from "@weft/design-system/Recipe"
import type { Look } from "@weft/design-system/ResolveSchema"
import { getNativeStyles } from "@weft/engine-native/Styles"
import { TextNativeRecipe } from "./text.component.recipe.native.ts"

export const TextNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: Recipe.Props<typeof TextNativeRecipe> & { readonly children: string }
) => {
  const { root } = getNativeStyles({ recipe: TextNativeRecipe, ...look, props: options })
  return h.text.style(root.text as UiNative.TextStyle).children(options.children)
}

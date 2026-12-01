import type * as UiNative from "@effect/ui-native/Native"
import type * as Recipe from "@weft/design-system/recipe"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { TextNativeRecipe } from "./text.component.recipe.native.ts"

export const TextNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: Recipe.Props<typeof TextNativeRecipe> & { readonly children: string }
) => {
  const { root } = getNativeStyles({ recipe: TextNativeRecipe, ...look, props: options })
  return h.text.style(root.text as UiNative.TextStyle).children(options.children)
}

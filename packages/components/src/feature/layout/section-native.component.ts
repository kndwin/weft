import type * as UiNative from "@effect/ui-native/Native"
import type * as Recipe from "@weft/design-system/Recipe"
import type { Look } from "@weft/design-system/ResolveSchema"
import { getNativeStyles } from "@weft/engine-native/Styles"
import { LayoutFooterNativeRecipe, LayoutHeaderNativeRecipe } from "./layout.component.recipe.native.ts"
import { SectionNativeRecipe } from "./section.component.recipe.native.ts"

export const SectionNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: Recipe.Props<typeof SectionNativeRecipe> & {
    readonly title?: string | undefined
    readonly description?: string | undefined
    readonly items?: ReadonlyArray<string> | undefined
    readonly children?: ReadonlyArray<UiNative.NoTextInput<Msg, unknown>> | undefined
  }
) => {
  const { root } = getNativeStyles({ recipe: SectionNativeRecipe, ...look, props: options })
  const body = root.text as UiNative.TextStyle
  const heading = getNativeStyles({ recipe: LayoutHeaderNativeRecipe, ...look }).root.text as UiNative.TextStyle
  const muted = getNativeStyles({ recipe: LayoutFooterNativeRecipe, ...look }).root.text as UiNative.TextStyle
  return h.view
    .style(root.view as UiNative.ViewStyle)
    .children(
      ...[options.title ?? []].flat().map((text) => h.text.style(heading).children(text)),
      ...[options.description ?? []].flat().map((text) => h.text.style(muted).children(text)),
      ...(options.items ?? []).map((item) => h.text.style(body).children(item)),
      ...(options.children ?? [])
    )
}

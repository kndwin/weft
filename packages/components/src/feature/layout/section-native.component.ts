import type * as UiNative from "@effect/ui-native/Native"
import type * as Recipe from "@weft/design-system/recipe"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { TextNative } from "../../platform/text/text-native.component.ts"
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
  return h.view
    .style(root.view as UiNative.ViewStyle)
    .children(
      ...[options.title ?? []].flat().map((text) => TextNative(h, look, { weight: "semibold", children: text })),
      ...[options.description ?? []]
        .flat()
        .map((text) => TextNative(h, look, { size: "1", tone: "muted", children: text })),
      ...(options.items ?? []).map((item) => TextNative(h, look, { children: item })),
      ...(options.children ?? [])
    )
}

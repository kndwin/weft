import type * as UiNative from "@effect/ui-native/Native"
import type * as Recipe from "@weft/design-system/recipe"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { SectionNative } from "./section-native.component.ts"
import { StackNativeRecipe } from "./stack.component.recipe.native.ts"

export const StackNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: Recipe.Props<typeof StackNativeRecipe> & {
    readonly items?: ReadonlyArray<string> | undefined
    readonly children?: ReadonlyArray<UiNative.NoTextInput<Msg, unknown>> | undefined
  }
) => {
  const { root } = getNativeStyles({ recipe: StackNativeRecipe, ...look, props: options })
  return h.view
    .style(root.view as UiNative.ViewStyle)
    .children(
      ...(options.items ?? []).map((label) => SectionNative(h, look, { surface: "muted", pad: "3", items: [label] })),
      ...(options.children ?? [])
    )
}

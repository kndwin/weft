import type * as UiNative from "@effect/ui-native/Native"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { FieldsetNativeRecipe } from "./fieldset.component.recipe.native.ts"

export const FieldsetNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: {
    readonly legend: string
    readonly children: ReadonlyArray<UiNative.NoTextInput<Msg, unknown>>
    readonly disabled?: boolean | undefined
  }
) => {
  const disabled = options.disabled === true
  const { root, legend } = getNativeStyles({ recipe: FieldsetNativeRecipe, ...look, states: { disabled } })
  return h.view
    .attr("accessibilityLabel", options.legend)
    .prop("accessibilityState", { disabled })
    .style(root.view as UiNative.ViewStyle)
    .children(h.text.style(legend.text as UiNative.TextStyle).children(options.legend), ...options.children)
}

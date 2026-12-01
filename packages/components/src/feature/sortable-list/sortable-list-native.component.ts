import { Pressable } from "@effect/ui-native/kit/Pressable"
import type * as UiNative from "@effect/ui-native/Native"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { SortableListNativeRecipe } from "./sortable-list.component.recipe.native.ts"

export const SortableListNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: {
    readonly label: string
    readonly items: ReadonlyArray<{ readonly id: string; readonly label: string }>
    readonly moving?: string | undefined
    readonly disabled?: boolean | undefined
    readonly onLift?: Msg | undefined
  }
) => {
  const disabled = options.disabled === true
  const { list } = getNativeStyles({ recipe: SortableListNativeRecipe, ...look, states: { disabled } })
  const row = (entry: { readonly id: string; readonly label: string }) => {
    const moving = entry.id === options.moving
    const { item, label, handle } = getNativeStyles({
      recipe: SortableListNativeRecipe,
      ...look,
      states: { disabled, focusVisible: moving }
    })
    return h.view
      .attr("accessibilityLabel", entry.label)
      .prop("accessibilityState", { selected: moving, disabled })
      .style(item.view as UiNative.ViewStyle)
      .children(
        h.text
          .style({
            ...(list.text as UiNative.TextStyle),
            ...(label.view as UiNative.TextStyle),
            ...(label.text as UiNative.TextStyle)
          })
          .children(entry.label),
        Pressable(h, { onPress: options.onLift, props: { disabled } })
          .attr("role", "button")
          .attr("accessibilityLabel", `Reorder ${entry.label}`)
          .style(handle.view as UiNative.ViewStyle)
          .children(h.text.style(handle.text as UiNative.TextStyle).children("≡"))
      )
  }
  return h.view
    .attr("accessibilityLabel", options.label)
    .style(list.view as UiNative.ViewStyle)
    .children(...options.items.map(row))
}

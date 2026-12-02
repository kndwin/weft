import { Pressable } from "@effect/ui-native/kit/Pressable"
import type * as UiNative from "@effect/ui-native/Native"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import { RadioGroupNativeRecipe } from "./radio-group.component.recipe.native.ts"

export const RadioGroupNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: {
    readonly label: string
    readonly value: string | null
    readonly items: ReadonlyArray<{ readonly value: string; readonly label: string; readonly disabled?: boolean }>
    readonly orientation?: "horizontal" | "vertical" | undefined
    readonly disabled?: boolean | undefined
    readonly onPick?: ((value: string) => Msg) | undefined
  }
) => {
  const props = { orientation: options.orientation ?? "vertical" }
  const { root } = getNativeStyles({
    recipe: RadioGroupNativeRecipe,
    ...look,
    props,
    states: { disabled: options.disabled === true }
  })
  return h.view
    .attr("role", "radiogroup")
    .attr("accessibilityLabel", options.label)
    .style(root.view as UiNative.ViewStyle)
    .children(
      ...options.items.map((entry) => {
        const checked = options.value === entry.value
        const disabled = options.disabled === true || entry.disabled === true
        const { item, radio, indicator } = getNativeStyles({
          recipe: RadioGroupNativeRecipe,
          ...look,
          props,
          states: { checked, disabled }
        })
        const dot = Match.value(checked).pipe(
          Match.when(true, () => [h.view.style(indicator.view as UiNative.ViewStyle)]),
          Match.orElse(() => [])
        )
        return Pressable(h, { ...(disabled !== true && { onPress: options.onPick?.(entry.value) }) })
          .attr("role", "radio")
          .prop("accessibilityState", { checked, disabled })
          .style({ ...(item.view as UiNative.ViewStyle), flexDirection: "row" })
          .children(
            h.view.style(radio.view as UiNative.ViewStyle).children(...dot),
            h.text.style({ ...root.text, ...item.text } as UiNative.TextStyle).children(entry.label)
          )
      })
    )
}

import { Pressable } from "@effect/ui-native/kit/Pressable"
import type * as UiNative from "@effect/ui-native/Native"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { TabsNativeRecipe } from "./tabs.component.recipe.native.ts"

export const TabsNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: {
    readonly value: string
    readonly tabs: ReadonlyArray<{
      readonly value: string
      readonly label: string
      readonly disabled?: boolean | undefined
      readonly content?: string | undefined
      readonly onPress?: Msg | undefined
    }>
  }
) => {
  const { root, list, panel } = getNativeStyles({ recipe: TabsNativeRecipe, ...look })
  const content = options.tabs.find((item) => item.value === options.value)?.content ?? ""
  return h.view.style(root.view as UiNative.ViewStyle).children(
    h.view
      .attr("role", "tablist")
      .style(list.view as UiNative.ViewStyle)
      .children(
        ...options.tabs.map((item) => {
          const active = item.value === options.value
          const disabled = item.disabled === true
          const { tab } = getNativeStyles({ recipe: TabsNativeRecipe, ...look, states: { active, disabled } })
          return Pressable(h, { ...(disabled !== true && { onPress: item.onPress }) })
            .attr("role", "tab")
            .attr("accessibilityLabel", item.label)
            .prop("accessibilityState", { selected: active, disabled })
            .style(tab.view as UiNative.ViewStyle)
            .children(h.text.style(tab.text as UiNative.TextStyle).children(item.label))
        })
      ),
    h.text.style(panel.text as UiNative.TextStyle).children(content)
  )
}

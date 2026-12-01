import { Pressable } from "@effect/ui-native/kit/Pressable"
import type * as UiNative from "@effect/ui-native/Native"
import type * as Recipe from "@weft/design-system/recipe"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { ToggleNativeRecipe } from "./toggle.component.recipe.native.ts"

export const ToggleNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: Recipe.Props<typeof ToggleNativeRecipe> & {
    readonly label: string
    readonly pressed: boolean
    readonly disabled?: boolean | undefined
    readonly onToggle?: Msg | undefined
  }
) => {
  const { label: _label, pressed: _pressed, disabled: _disabled, onToggle: _onToggle, ...props } = options
  const { root } = getNativeStyles({
    recipe: ToggleNativeRecipe,
    ...look,
    props,
    states: { pressed: options.pressed, disabled: options.disabled === true }
  })
  return Pressable(h, { onPress: options.onToggle, props: { disabled: options.disabled } })
    .attr("role", "button")
    .attr("accessibilityLabel", options.label)
    .prop("accessibilityState", { selected: options.pressed, disabled: options.disabled === true })
    .style({ ...(root.view as UiNative.ViewStyle), flexDirection: "row", alignSelf: "flex-start" })
    .children(h.text.style(root.text as UiNative.TextStyle).children(options.label))
}

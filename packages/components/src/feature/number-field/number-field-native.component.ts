import { Pressable } from "@effect/ui-native/kit/Pressable"
import type * as UiNative from "@effect/ui-native/Native"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import { NumberFieldNativeRecipe } from "./number-field.component.recipe.native.ts"

export const NumberFieldNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: {
    readonly label: string
    readonly value: number | null
    readonly min?: number | undefined
    readonly max?: number | undefined
    readonly disabled?: boolean | undefined
    readonly invalid?: boolean | undefined
    readonly focused?: "input" | "decrement" | "increment" | undefined
    readonly onDecrement?: Msg | undefined
    readonly onIncrement?: Msg | undefined
  }
) => {
  const disabled = options.disabled === true
  const value = options.value ?? 0
  const { root, label, group, input } = getNativeStyles({
    recipe: NumberFieldNativeRecipe,
    ...look,
    states: { disabled, focused: options.focused === "input", invalid: options.invalid === true }
  })
  const step = (glyph: string, name: string, blocked: boolean, onPress: Msg | undefined) => {
    const getStep = (pressed: boolean) =>
      getNativeStyles({
        recipe: NumberFieldNativeRecipe,
        ...look,
        states: { disabled: disabled || blocked, hover: pressed }
      }).step
    const rest = getStep(false)
    const down = getStep(true)
    return Pressable(h, {
      onPress,
      props: { disabled: disabled || blocked, pressedStyle: down.view as UiNative.ViewStyle }
    })
      .attr("role", "button")
      .attr("accessibilityLabel", name)
      .style(rest.view as UiNative.ViewStyle)
      .children(h.text.style(rest.text as UiNative.TextStyle).children(glyph))
  }
  const divider = { width: group.view["borderWidth"], backgroundColor: group.view["borderColor"] } as UiNative.ViewStyle
  return h.view
    .attr("accessibilityLabel", options.label)
    .style(root.view as UiNative.ViewStyle)
    .children(
      h.text.style(label.text as UiNative.TextStyle).children(options.label),
      h.view.style(group.view as UiNative.ViewStyle).children(
        step("−", "Decrease", options.min !== undefined && value <= options.min, options.onDecrement),
        h.view.style(divider),
        h.view
          .style({ ...(input.view as UiNative.ViewStyle), justifyContent: "center", alignItems: "center" })
          .children(
            h.text.style({ ...(input.text as UiNative.TextStyle), fontVariant: ["tabular-nums"] }).children(
              Match.value(options.value).pipe(
                Match.when(null, () => "–"),
                Match.orElse((n) => String(n))
              )
            )
          ),
        h.view.style(divider),
        step("+", "Increase", options.max !== undefined && value >= options.max, options.onIncrement)
      )
    )
}

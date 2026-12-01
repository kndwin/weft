import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import * as RN from "react-native"
import { NumberFieldNativeRecipe } from "./number-field.component.recipe.native.ts"

export const NumberFieldReactNative = (props: {
  readonly look: Look
  readonly label: string
  readonly value: number | null
  readonly min?: number | undefined
  readonly max?: number | undefined
  readonly disabled?: boolean | undefined
  readonly invalid?: boolean | undefined
  readonly focused?: "input" | "decrement" | "increment" | undefined
  readonly onValueChange?: ((value: number) => void) | undefined
}) => {
  const disabled = props.disabled === true
  const value = props.value ?? 0
  const { root, label, group, input } = getNativeStyles({
    recipe: NumberFieldNativeRecipe,
    ...props.look,
    states: { disabled, focused: props.focused === "input", invalid: props.invalid === true }
  })
  const step = (glyph: string, name: string, blocked: boolean, next: number) => {
    const getStep = (pressed: boolean) =>
      getNativeStyles({
        recipe: NumberFieldNativeRecipe,
        ...props.look,
        states: { disabled: disabled || blocked, hover: pressed }
      }).step
    const rest = getStep(false)
    const down = getStep(true)
    return (
      <RN.Pressable
        role="button"
        accessibilityLabel={name}
        disabled={disabled || blocked}
        onPress={() => props.onValueChange?.(next)}
        style={(state) =>
          Match.value(state.pressed).pipe(
            Match.when(true, () => down.view as RN.ViewStyle),
            Match.orElse(() => rest.view as RN.ViewStyle)
          )
        }
      >
        <RN.Text style={rest.text as RN.TextStyle}>{glyph}</RN.Text>
      </RN.Pressable>
    )
  }
  const divider = { width: group.view["borderWidth"], backgroundColor: group.view["borderColor"] } as RN.ViewStyle
  return (
    <RN.View accessibilityLabel={props.label} style={root.view as RN.ViewStyle}>
      <RN.Text style={label.text as RN.TextStyle}>{props.label}</RN.Text>
      <RN.View style={group.view as RN.ViewStyle}>
        {step("−", "Decrease", props.min !== undefined && value <= props.min, value - 1)}
        <RN.View style={divider} />
        <RN.View style={{ ...(input.view as RN.ViewStyle), justifyContent: "center", alignItems: "center" }}>
          <RN.Text style={{ ...(input.text as RN.TextStyle), fontVariant: ["tabular-nums"] }}>
            {Match.value(props.value).pipe(
              Match.when(null, () => "–"),
              Match.orElse((n) => String(n))
            )}
          </RN.Text>
        </RN.View>
        <RN.View style={divider} />
        {step("+", "Increase", props.max !== undefined && value >= props.max, value + 1)}
      </RN.View>
    </RN.View>
  )
}

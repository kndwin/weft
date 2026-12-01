import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import * as RN from "react-native"
import { RadioGroupNativeRecipe } from "./radio-group.component.recipe.native.ts"

export const RadioGroupReactNative = (props: {
  readonly look: Look
  readonly label: string
  readonly value: string | null
  readonly items: ReadonlyArray<{ readonly value: string; readonly label: string; readonly disabled?: boolean }>
  readonly orientation?: "horizontal" | "vertical" | undefined
  readonly disabled?: boolean | undefined
  readonly onValueChange?: ((value: string) => void) | undefined
}) => {
  const recipeProps = { orientation: props.orientation ?? "vertical" }
  const { root } = getNativeStyles({
    recipe: RadioGroupNativeRecipe,
    ...props.look,
    props: recipeProps,
    states: { disabled: props.disabled === true }
  })
  return (
    <RN.View role="radiogroup" accessibilityLabel={props.label} style={root.view as RN.ViewStyle}>
      {props.items.map((entry) => {
        const checked = props.value === entry.value
        const disabled = props.disabled === true || entry.disabled === true
        const { item, radio, indicator } = getNativeStyles({
          recipe: RadioGroupNativeRecipe,
          ...props.look,
          props: recipeProps,
          states: { checked, disabled }
        })
        return (
          <RN.Pressable
            key={entry.value}
            role="radio"
            disabled={disabled}
            onPress={() => props.onValueChange?.(entry.value)}
            accessibilityState={{ checked, disabled }}
            style={{ ...(item.view as RN.ViewStyle), flexDirection: "row" }}
          >
            <RN.View style={radio.view as RN.ViewStyle}>
              {Match.value(checked).pipe(
                Match.when(true, () => <RN.View style={indicator.view as RN.ViewStyle} />),
                Match.orElse(() => null)
              )}
            </RN.View>
            <RN.Text style={{ ...root.text, ...item.text } as RN.TextStyle}>{entry.label}</RN.Text>
          </RN.Pressable>
        )
      })}
    </RN.View>
  )
}

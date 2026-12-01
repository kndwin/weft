import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import * as RN from "react-native"
import { CheckboxGroupNativeRecipe } from "./checkbox-group.component.recipe.native.ts"
import { CheckboxReactNative } from "./checkbox-react-native.component.tsx"

export const CheckboxGroupReactNative = (props: {
  readonly look: Look
  readonly label: string
  readonly items: ReadonlyArray<{ readonly value: string; readonly label: string }>
  readonly value: ReadonlyArray<string>
  readonly parentLabel?: string | undefined
  readonly disabled?: boolean | undefined
  readonly onValueChange?: ((value: ReadonlyArray<string>) => void) | undefined
}) => {
  const disabled = props.disabled === true
  const { root, items } = getNativeStyles({ recipe: CheckboxGroupNativeRecipe, ...props.look, states: { disabled } })
  const picked = props.items.filter((item) => props.value.includes(item.value)).length
  const members = props.items.map((item) => (
    <CheckboxReactNative
      key={item.value}
      look={props.look}
      label={item.label}
      checked={props.value.includes(item.value)}
      disabled={disabled}
      onCheckedChange={(checked) =>
        props.onValueChange?.(
          Match.value(checked).pipe(
            Match.when(true, () => [...props.value, item.value]),
            Match.orElse(() => props.value.filter((value) => value !== item.value))
          )
        )
      }
    />
  ))
  return (
    <RN.View accessibilityLabel={props.label} style={{ ...(root.view as RN.ViewStyle), flexDirection: "column" }}>
      {Match.value(props.parentLabel).pipe(
        Match.when(undefined, () => members),
        Match.orElse((text) => [
          <CheckboxReactNative
            key="parent"
            look={props.look}
            label={text}
            checked={picked > 0 && picked === props.items.length}
            indeterminate={picked > 0 && picked < props.items.length}
            disabled={disabled}
            onCheckedChange={(checked) =>
              props.onValueChange?.(
                Match.value(checked).pipe(
                  Match.when(true, () => props.items.map((item) => item.value)),
                  Match.orElse(() => [])
                )
              )
            }
          />,
          <RN.View key="items" style={{ ...(items.view as RN.ViewStyle), flexDirection: "column" }}>
            {members}
          </RN.View>
        ])
      )}
    </RN.View>
  )
}

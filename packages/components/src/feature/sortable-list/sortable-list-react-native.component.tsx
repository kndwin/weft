import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import * as RN from "react-native"
import { SortableListNativeRecipe } from "./sortable-list.component.recipe.native.ts"

export const SortableListReactNative = (props: {
  readonly look: Look
  readonly label: string
  readonly items: ReadonlyArray<{ readonly id: string; readonly label: string }>
  readonly moving?: string | undefined
  readonly disabled?: boolean | undefined
  readonly onLift?: ((id: string) => void) | undefined
}) => {
  const disabled = props.disabled === true
  const { list } = getNativeStyles({ recipe: SortableListNativeRecipe, ...props.look, states: { disabled } })
  return (
    <RN.View accessibilityLabel={props.label} style={list.view as RN.ViewStyle}>
      {props.items.map((entry) => {
        const moving = entry.id === props.moving
        const { item, label, handle } = getNativeStyles({
          recipe: SortableListNativeRecipe,
          ...props.look,
          states: { disabled, focusVisible: moving }
        })
        return (
          <RN.View
            key={entry.id}
            accessibilityLabel={entry.label}
            accessibilityState={{ selected: moving, disabled }}
            style={item.view as RN.ViewStyle}
          >
            <RN.Text
              style={{
                ...(list.text as RN.TextStyle),
                ...(label.view as RN.TextStyle),
                ...(label.text as RN.TextStyle)
              }}
            >
              {entry.label}
            </RN.Text>
            <RN.Pressable
              role="button"
              accessibilityLabel={`Reorder ${entry.label}`}
              disabled={disabled}
              onPress={() => props.onLift?.(entry.id)}
              style={handle.view as RN.ViewStyle}
            >
              <RN.Text style={handle.text as RN.TextStyle}>≡</RN.Text>
            </RN.Pressable>
          </RN.View>
        )
      })}
    </RN.View>
  )
}

import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import * as RN from "react-native"
import { TabsNativeRecipe } from "./tabs.component.recipe.native.ts"

export const TabsReactNative = (props: {
  readonly look: Look
  readonly value: string
  readonly tabs: ReadonlyArray<{
    readonly value: string
    readonly label: string
    readonly disabled?: boolean | undefined
    readonly content?: string | undefined
  }>
  readonly onValueChange?: ((value: string) => void) | undefined
}) => {
  const { root, list, panel } = getNativeStyles({ recipe: TabsNativeRecipe, ...props.look })
  const content = props.tabs.find((item) => item.value === props.value)?.content ?? ""
  return (
    <RN.View style={root.view as RN.ViewStyle}>
      <RN.View role="tablist" style={list.view as RN.ViewStyle}>
        {props.tabs.map((item) => {
          const active = item.value === props.value
          const disabled = item.disabled === true
          const { tab } = getNativeStyles({ recipe: TabsNativeRecipe, ...props.look, states: { active, disabled } })
          return (
            <RN.Pressable
              key={item.value}
              role="tab"
              accessibilityLabel={item.label}
              disabled={disabled}
              onPress={() => props.onValueChange?.(item.value)}
              accessibilityState={{ selected: active, disabled }}
              style={tab.view as RN.ViewStyle}
            >
              <RN.Text style={tab.text as RN.TextStyle}>{item.label}</RN.Text>
            </RN.Pressable>
          )
        })}
      </RN.View>
      <RN.Text style={panel.text as RN.TextStyle}>{content}</RN.Text>
    </RN.View>
  )
}

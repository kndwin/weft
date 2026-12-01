import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import type { ReactNode } from "react"
import * as RN from "react-native"
import { FieldsetNativeRecipe } from "./fieldset.component.recipe.native.ts"

export const FieldsetReactNative = (props: {
  readonly look: Look
  readonly legend: string
  readonly children?: ReactNode
  readonly disabled?: boolean | undefined
}) => {
  const disabled = props.disabled === true
  const { root, legend } = getNativeStyles({ recipe: FieldsetNativeRecipe, ...props.look, states: { disabled } })
  return (
    <RN.View accessibilityLabel={props.legend} accessibilityState={{ disabled }} style={root.view as RN.ViewStyle}>
      <RN.Text style={legend.text as RN.TextStyle}>{props.legend}</RN.Text>
      {props.children}
    </RN.View>
  )
}

import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import * as RN from "react-native"
import { ButtonReactNative } from "../../platform/button/button-react-native.component.tsx"
import { TooltipNativeRecipe } from "./tooltip.component.recipe.native.ts"

export const TooltipReactNative = (props: {
  readonly look: Look
  readonly trigger: string
  readonly content: string
  readonly label?: string | undefined
  readonly open?: boolean | undefined
  readonly onPress?: (() => void) | undefined
}) => {
  const open = props.open !== false
  const { positioner, popup } = getNativeStyles({ recipe: TooltipNativeRecipe, ...props.look, states: { open } })
  return (
    <RN.View style={{ ...(positioner.view as RN.ViewStyle), alignItems: "center" }}>
      <ButtonReactNative
        look={props.look}
        label={props.trigger}
        tone="ghost"
        onPress={props.onPress}
        accessibilityLabel={props.label ?? props.content}
      />
      {Match.value(open).pipe(
        Match.when(true, () => (
          <RN.View role="tooltip" style={popup.view as RN.ViewStyle}>
            <RN.Text style={popup.text as RN.TextStyle}>{props.content}</RN.Text>
          </RN.View>
        )),
        Match.orElse(() => null)
      )}
    </RN.View>
  )
}

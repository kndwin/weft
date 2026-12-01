import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import * as RN from "react-native"
import { TextReactNative } from "../../platform/text/text-react-native.component.tsx"
import { PreviewCardNativeRecipe } from "./preview-card.component.recipe.native.ts"

export const PreviewCardReactNative = (props: {
  readonly look: Look
  readonly trigger: string
  readonly title: string
  readonly description?: string | undefined
  readonly before?: string | undefined
  readonly after?: string | undefined
  readonly onPress?: (() => void) | undefined
}) => {
  const { trigger, positioner, popup } = getNativeStyles({ recipe: PreviewCardNativeRecipe, ...props.look })
  const base = popup.text as RN.TextStyle
  return (
    <RN.View style={{ ...(positioner.view as RN.ViewStyle), alignItems: "flex-start" }}>
      <RN.Pressable role="link" onPress={props.onPress}>
        <RN.Text style={base}>
          {props.before ?? ""}
          <RN.Text style={{ ...base, ...(trigger.text as RN.TextStyle) }}>{props.trigger}</RN.Text>
          {props.after ?? ""}
        </RN.Text>
      </RN.Pressable>
      <RN.View role="dialog" style={popup.view as RN.ViewStyle}>
        <TextReactNative look={props.look} weight="semibold">
          {props.title}
        </TextReactNative>
        {Match.value(props.description).pipe(
          Match.when(undefined, () => null),
          Match.orElse((text) => (
            <TextReactNative look={props.look} tone="muted">
              {text}
            </TextReactNative>
          ))
        )}
      </RN.View>
    </RN.View>
  )
}

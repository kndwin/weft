import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Array, Match } from "effect"
import * as RN from "react-native"
import { TextReactNative } from "../../platform/text/text-react-native.component.tsx"
import { OtpFieldNativeRecipe } from "./otp-field.component.recipe.native.ts"

export const OtpFieldReactNative = (props: {
  readonly look: Look
  readonly label: string
  readonly value: string
  readonly length?: number | undefined
  readonly focused?: number | undefined
  readonly invalid?: boolean | undefined
  readonly disabled?: boolean | undefined
  readonly hint?: string | undefined
}) => {
  const disabled = props.disabled === true
  const { root } = getNativeStyles({ recipe: OtpFieldNativeRecipe, ...props.look, states: { disabled } })
  const slot = (index: number) => {
    const char = props.value.charAt(index)
    const focused = props.focused === index
    const { slot: style } = getNativeStyles({
      recipe: OtpFieldNativeRecipe,
      ...props.look,
      states: { filled: char !== "", invalid: props.invalid === true, focusVisible: focused }
    })
    return (
      <RN.View key={index} accessibilityLabel={`Digit ${index + 1}`} style={style.view as RN.ViewStyle}>
        {Match.value(char === "" && focused).pipe(
          Match.when(true, () => (
            <RN.View
              style={
                {
                  width: style.view["borderWidth"],
                  height: "50%",
                  backgroundColor: style.view["borderColor"]
                } as RN.ViewStyle
              }
            />
          )),
          Match.orElse(() => <RN.Text style={style.text as RN.TextStyle}>{char}</RN.Text>)
        )}
      </RN.View>
    )
  }
  return (
    <RN.View
      accessibilityLabel={props.label}
      accessibilityState={{ disabled }}
      style={{ flexDirection: "column", gap: (root.view as { readonly gap?: number }).gap ?? 0 }}
    >
      <TextReactNative look={props.look} size="2" weight="medium">
        {props.label}
      </TextReactNative>
      <RN.View style={root.view as RN.ViewStyle}>{Array.makeBy(props.length ?? 6, slot)}</RN.View>
      {Match.value(props.hint).pipe(
        Match.when(undefined, () => null),
        Match.orElse((text) => (
          <TextReactNative look={props.look} size="2" tone="muted">
            {text}
          </TextReactNative>
        ))
      )}
    </RN.View>
  )
}

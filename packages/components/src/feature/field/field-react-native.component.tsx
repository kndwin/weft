import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import * as RN from "react-native"
import { FieldNativeRecipe } from "./field.component.recipe.native.ts"
import { InputNativeRecipe } from "./input.component.recipe.native.ts"

export const FieldReactNative = (props: {
  readonly look: Look
  readonly value: string
  readonly label?: string | undefined
  readonly placeholder?: string | undefined
  readonly description?: string | undefined
  readonly error?: string | undefined
  readonly invalid?: boolean | undefined
  readonly disabled?: boolean | undefined
  readonly focused?: boolean | undefined
  readonly type?: string | undefined
  readonly size?: "1" | "2" | undefined
}) => {
  const invalid = props.invalid === true
  const disabled = props.disabled === true
  const { root, label, description, error } = getNativeStyles({
    recipe: FieldNativeRecipe,
    ...props.look,
    states: { disabled, invalid }
  })
  const input = getNativeStyles({
    recipe: InputNativeRecipe,
    ...props.look,
    props: { size: props.size ?? "2" },
    states: { invalid, disabled, focusVisible: props.focused === true }
  }).root
  const shown = Match.value(props.type).pipe(
    Match.when("password", () => "•".repeat(props.value.length)),
    Match.orElse(() => props.value)
  )
  return (
    <RN.View accessibilityLabel={props.label ?? props.placeholder ?? ""} style={root.view as RN.ViewStyle}>
      {Match.value(props.label).pipe(
        Match.when(undefined, () => null),
        Match.orElse((text) => <RN.Text style={label.text as RN.TextStyle}>{text}</RN.Text>)
      )}
      <RN.View style={input.view as RN.ViewStyle}>
        {Match.value(shown).pipe(
          Match.when("", () => (
            <RN.Text style={{ ...(input.text as RN.TextStyle), color: description.text["color"] as string }}>
              {props.placeholder ?? ""}
            </RN.Text>
          )),
          Match.orElse((text) => <RN.Text style={input.text as RN.TextStyle}>{text}</RN.Text>)
        )}
      </RN.View>
      {Match.value(props.description).pipe(
        Match.when(undefined, () => null),
        Match.orElse((text) => <RN.Text style={description.text as RN.TextStyle}>{text}</RN.Text>)
      )}
      {Match.value(invalid && props.error !== undefined).pipe(
        Match.when(true, () => <RN.Text style={error.text as RN.TextStyle}>{props.error ?? ""}</RN.Text>),
        Match.orElse(() => null)
      )}
    </RN.View>
  )
}

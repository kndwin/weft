import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Children, type ReactNode } from "react"
import { Match } from "effect"
import * as RN from "react-native"
import { ButtonReactNative, type ButtonReactNativeProps } from "../../platform/button/button-react-native.component.tsx"
import { PopoverNativeRecipe } from "./popover.component.recipe.native.ts"

export const PopoverReactNative = (props: {
  readonly look: Look
  readonly trigger: string
  readonly tone?: ButtonReactNativeProps["tone"]
  readonly title?: string | undefined
  readonly description?: string | undefined
  readonly body?: string | undefined
  readonly children?: ReactNode
  readonly wide?: boolean | undefined
  readonly onPress?: (() => void) | undefined
}) => {
  const { positioner, popup, title, description, body } = getNativeStyles({
    recipe: PopoverNativeRecipe,
    ...props.look,
    props: { wide: props.wide }
  })
  const base = popup.text as RN.TextStyle
  return (
    <RN.View style={{ ...(positioner.view as RN.ViewStyle), alignItems: "flex-start" }}>
      <ButtonReactNative
        look={props.look}
        label={props.trigger}
        tone={props.tone ?? "neutral"}
        pressed
        onPress={props.onPress}
      />
      <RN.View role="dialog" style={popup.view as RN.ViewStyle}>
        {Match.value(props.title).pipe(
          Match.when(undefined, () => null),
          Match.orElse((text) => <RN.Text style={{ ...base, ...(title.text as RN.TextStyle) }}>{text}</RN.Text>)
        )}
        {Match.value(props.description).pipe(
          Match.when(undefined, () => null),
          Match.orElse((text) => <RN.Text style={{ ...base, ...(description.text as RN.TextStyle) }}>{text}</RN.Text>)
        )}
        {Match.value(props.body === undefined && Children.count(props.children) === 0).pipe(
          Match.when(true, () => null),
          Match.orElse(() => (
            <RN.View style={body.view as RN.ViewStyle}>
              {[props.body ?? []].flat().map((line) => (
                <RN.Text key="body" style={{ ...base, ...(body.text as RN.TextStyle) }}>
                  {line}
                </RN.Text>
              ))}
              {props.children}
            </RN.View>
          ))
        )}
      </RN.View>
    </RN.View>
  )
}

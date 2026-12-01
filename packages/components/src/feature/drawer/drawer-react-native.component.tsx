import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import { Children, type ReactNode } from "react"
import * as RN from "react-native"
import { ButtonReactNative, type ButtonReactNativeProps } from "../../platform/button/button-react-native.component.tsx"
import { DrawerNativeRecipe } from "./drawer.component.recipe.native.ts"

export const DrawerReactNative = (props: {
  readonly look: Look
  readonly title: string
  readonly side?: "right" | "left" | "bottom" | undefined
  readonly description?: string | undefined
  readonly body?: string | undefined
  readonly children?: ReactNode
  readonly actions?:
    | ReadonlyArray<{
        readonly label: string
        readonly tone?: ButtonReactNativeProps["tone"]
        readonly onPress?: (() => void) | undefined
      }>
    | undefined
  readonly close?: string | undefined
  readonly onOpenChange?: ((open: boolean) => void) | undefined
}) => {
  const { backdrop, viewport, popup, title, description, content, footer, handle } = getNativeStyles({
    recipe: DrawerNativeRecipe,
    ...props.look,
    props: { side: props.side ?? "bottom" }
  })
  const base = popup.text as RN.TextStyle
  const buttons = [
    ...(props.actions ?? []).map((action) => (
      <ButtonReactNative
        look={props.look}
        label={action.label}
        tone={action.tone ?? "neutral"}
        onPress={action.onPress}
      />
    )),
    <ButtonReactNative
      look={props.look}
      label={props.close ?? "Close"}
      tone="neutral"
      onPress={() => props.onOpenChange?.(false)}
    />
  ]
  return (
    <RN.View style={backdrop.view as RN.ViewStyle}>
      <RN.View style={viewport.view as RN.ViewStyle}>
        <RN.View role="dialog" style={popup.view as RN.ViewStyle}>
          <RN.View style={handle.view as RN.ViewStyle} />
          <RN.Text style={{ ...base, ...(title.text as RN.TextStyle) }}>{props.title}</RN.Text>
          {Match.value(props.description).pipe(
            Match.when(undefined, () => null),
            Match.orElse((text) => <RN.Text style={{ ...base, ...(description.text as RN.TextStyle) }}>{text}</RN.Text>)
          )}
          {Match.value(props.body).pipe(
            Match.when(undefined, () => null),
            Match.orElse((text) => (
              <RN.View style={content.view as RN.ViewStyle}>
                <RN.Text style={{ ...base, ...(content.text as RN.TextStyle) }}>{text}</RN.Text>
              </RN.View>
            ))
          )}
          {Match.value(Children.count(props.children)).pipe(
            Match.when(0, () => null),
            Match.orElse(() => <RN.View style={content.view as RN.ViewStyle}>{props.children}</RN.View>)
          )}
          <RN.View style={{ ...(footer.view as RN.ViewStyle), flexDirection: "row" }}>
            {buttons.map((button, index) => (
              <RN.View key={index} style={{ flexGrow: 1 }}>
                {button}
              </RN.View>
            ))}
          </RN.View>
        </RN.View>
      </RN.View>
    </RN.View>
  )
}

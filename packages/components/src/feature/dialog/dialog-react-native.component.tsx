import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import { Children, type ReactNode } from "react"
import * as RN from "react-native"
import { ButtonReactNative, type ButtonReactNativeProps } from "../../platform/button/button-react-native.component.tsx"
import { ButtonNativeRecipe } from "../../platform/button/button.component.recipe.native.ts"
import { DialogNativeRecipe } from "./dialog.component.recipe.native.ts"

export const DialogReactNative = (props: {
  readonly look: Look
  readonly title: string
  readonly description?: string | undefined
  readonly body?: string | undefined
  readonly children?: ReactNode
  readonly field?: { readonly label: string; readonly value: string } | undefined
  readonly actions?:
    | ReadonlyArray<{
        readonly label: string
        readonly tone?: ButtonReactNativeProps["tone"]
        readonly onPress?: (() => void) | undefined
      }>
    | undefined
  readonly closable?: boolean | undefined
  readonly onOpenChange?: ((open: boolean) => void) | undefined
  readonly size?: "1" | "2" | undefined
  readonly wide?: boolean | undefined
}) => {
  const { backdrop, viewport, popup, header, title, description, body, footer, close } = getNativeStyles({
    recipe: DialogNativeRecipe,
    ...props.look,
    props: { size: props.size, wide: props.wide }
  })
  const base = popup.text as RN.TextStyle
  const control = getNativeStyles({ recipe: ButtonNativeRecipe, ...props.look, props: { tone: "neutral" } }).root
  const actions = props.actions ?? []
  const gap = (header.view as RN.ViewStyle).gap
  return (
    <RN.View style={backdrop.view as RN.ViewStyle}>
      <RN.View style={viewport.view as RN.ViewStyle}>
        <RN.View role="dialog" style={{ ...(popup.view as RN.ViewStyle), alignSelf: "center" }}>
          <RN.View style={header.view as RN.ViewStyle}>
            <RN.View style={{ flexDirection: "row", alignItems: "center" }}>
              <RN.Text
                style={{
                  ...base,
                  ...(title.text as RN.TextStyle),
                  flexGrow: (title.view as RN.ViewStyle).flexGrow,
                  flexShrink: (title.view as RN.ViewStyle).flexShrink
                }}
              >
                {props.title}
              </RN.Text>
              {Match.value(props.closable === true).pipe(
                Match.when(true, () => (
                  <RN.Pressable
                    role="button"
                    accessibilityLabel="Close"
                    onPress={() => props.onOpenChange?.(false)}
                    style={close.view as RN.ViewStyle}
                  >
                    <RN.Text style={{ ...base, ...(close.text as RN.TextStyle) }}>✕</RN.Text>
                  </RN.Pressable>
                )),
                Match.orElse(() => null)
              )}
            </RN.View>
            {Match.value(props.description).pipe(
              Match.when(undefined, () => null),
              Match.orElse((text) => (
                <RN.Text style={{ ...base, ...(description.text as RN.TextStyle) }}>{text}</RN.Text>
              ))
            )}
          </RN.View>
          {Match.value(props.body).pipe(
            Match.when(undefined, () => null),
            Match.orElse((text) => <RN.Text style={{ ...base, ...(body.text as RN.TextStyle) }}>{text}</RN.Text>)
          )}
          {Match.value(Children.count(props.children)).pipe(
            Match.when(0, () => null),
            Match.orElse(() => <RN.View style={{ ...(body.view as RN.ViewStyle), gap }}>{props.children}</RN.View>)
          )}
          {Match.value(props.field).pipe(
            Match.when(undefined, () => null),
            Match.orElse((field) => (
              <RN.View style={{ ...(body.view as RN.ViewStyle), gap }}>
                <RN.Text style={{ ...base, ...(body.text as RN.TextStyle), fontWeight: "500" }}>{field.label}</RN.Text>
                <RN.View
                  style={{
                    ...(control.view as RN.ViewStyle),
                    backgroundColor: (popup.view as RN.ViewStyle).backgroundColor,
                    borderColor: (popup.view as RN.ViewStyle).borderColor,
                    alignItems: "flex-start"
                  }}
                >
                  <RN.Text style={{ ...base, ...(body.text as RN.TextStyle) }}>{field.value}</RN.Text>
                </RN.View>
              </RN.View>
            ))
          )}
          {Match.value(actions.length).pipe(
            Match.when(0, () => null),
            Match.orElse(() => (
              <RN.View style={{ ...(footer.view as RN.ViewStyle), flexDirection: "row" }}>
                {actions.map((action, index) => (
                  <RN.View key={index} style={{ flexGrow: 1 }}>
                    <ButtonReactNative
                      look={props.look}
                      label={action.label}
                      tone={action.tone ?? "neutral"}
                      onPress={action.onPress}
                    />
                  </RN.View>
                ))}
              </RN.View>
            ))
          )}
        </RN.View>
      </RN.View>
    </RN.View>
  )
}

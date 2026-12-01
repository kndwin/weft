import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import * as RN from "react-native"
import { ToastNativeRecipe } from "./toast.component.recipe.native.ts"

export const ToastReactNative = (props: {
  readonly look: Look
  readonly toasts: ReadonlyArray<{
    readonly title?: string | undefined
    readonly description?: string | undefined
    readonly type?: "success" | "error" | undefined
  }>
  readonly onDismiss?: ((index: number) => void) | undefined
}) => {
  const { viewport } = getNativeStyles({ recipe: ToastNativeRecipe, ...props.look })
  return (
    <RN.View style={viewport.view as RN.ViewStyle}>
      {props.toasts.map(({ title, description, type }, index) => {
        const {
          root,
          title: heading,
          description: body,
          close
        } = getNativeStyles({
          recipe: ToastNativeRecipe,
          ...props.look,
          states: { success: type === "success", error: type === "error" }
        })
        const glyph = Match.value(type).pipe(
          Match.when("success", () => "✓ "),
          Match.when("error", () => "✗ "),
          Match.orElse(() => "")
        )
        return (
          <RN.View key={index} role="status" style={root.view as RN.ViewStyle}>
            {Match.value(title).pipe(
              Match.when(undefined, () => null),
              Match.orElse((text) => (
                <RN.Text style={{ ...root.text, ...heading.text } as RN.TextStyle}>{`${glyph}${text}`}</RN.Text>
              ))
            )}
            {Match.value(description).pipe(
              Match.when(undefined, () => null),
              Match.orElse((text) => <RN.Text style={{ ...root.text, ...body.text } as RN.TextStyle}>{text}</RN.Text>)
            )}
            <RN.Pressable
              role="button"
              accessibilityLabel="Dismiss"
              onPress={() => props.onDismiss?.(index)}
              style={close.view as RN.ViewStyle}
            >
              <RN.Text style={{ ...root.text, ...body.text } as RN.TextStyle}>✕</RN.Text>
            </RN.Pressable>
          </RN.View>
        )
      })}
    </RN.View>
  )
}

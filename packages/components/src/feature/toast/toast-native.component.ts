import { Pressable } from "@effect/ui-native/kit/Pressable"
import type * as UiNative from "@effect/ui-native/Native"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import { ToastNativeRecipe } from "./toast.component.recipe.native.ts"

export const ToastNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: {
    readonly toasts: ReadonlyArray<{
      readonly title?: string | undefined
      readonly description?: string | undefined
      readonly type?: "success" | "error" | undefined
    }>
    readonly onDismiss?: ((index: number) => Msg) | undefined
  }
) => {
  const { viewport } = getNativeStyles({ recipe: ToastNativeRecipe, ...look })
  return h.view.style(viewport.view as UiNative.ViewStyle).children(
    ...options.toasts.map(({ title, description, type }, index) => {
      const {
        root,
        title: heading,
        description: body,
        close
      } = getNativeStyles({
        recipe: ToastNativeRecipe,
        ...look,
        states: { success: type === "success", error: type === "error" }
      })
      const glyph = Match.value(type).pipe(
        Match.when("success", () => "✓ "),
        Match.when("error", () => "✗ "),
        Match.orElse(() => "")
      )
      return h.view
        .attr("role", "status")
        .style(root.view as UiNative.ViewStyle)
        .children(
          ...Match.value(title).pipe(
            Match.when(undefined, () => []),
            Match.orElse((text) => [
              h.text.style({ ...root.text, ...heading.text } as UiNative.TextStyle).children(`${glyph}${text}`)
            ])
          ),
          ...Match.value(description).pipe(
            Match.when(undefined, () => []),
            Match.orElse((text) => [h.text.style({ ...root.text, ...body.text } as UiNative.TextStyle).children(text)])
          ),
          Pressable(h, { onPress: options.onDismiss?.(index) })
            .attr("role", "button")
            .attr("accessibilityLabel", "Dismiss")
            .style(close.view as UiNative.ViewStyle)
            .children(h.text.style({ ...root.text, ...body.text } as UiNative.TextStyle).children("✕"))
        )
    })
  )
}

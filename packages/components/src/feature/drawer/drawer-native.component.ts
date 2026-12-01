import type * as UiNative from "@effect/ui-native/Native"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import { ButtonNative, type ButtonNativeOptions } from "../../platform/button/button-native.component.ts"
import { DrawerNativeRecipe } from "./drawer.component.recipe.native.ts"

export const DrawerNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: {
    readonly title: string
    readonly side?: "right" | "left" | "bottom" | undefined
    readonly description?: string | undefined
    readonly body?: string | undefined
    readonly children?: ReadonlyArray<UiNative.NoTextInput<Msg, unknown>> | undefined
    readonly actions?:
      | ReadonlyArray<{
          readonly label: string
          readonly tone?: ButtonNativeOptions<Msg>["tone"]
          readonly onPress?: Msg | undefined
        }>
      | undefined
    readonly close?: string | undefined
    readonly onClose?: Msg | undefined
  }
) => {
  const { backdrop, viewport, popup, title, description, content, footer, handle } = getNativeStyles({
    recipe: DrawerNativeRecipe,
    ...look,
    props: { side: options.side ?? "bottom" }
  })
  const base = popup.text as UiNative.TextStyle
  const buttons = [
    ...(options.actions ?? []).map((action) =>
      ButtonNative(h, look, { label: action.label, tone: action.tone ?? "neutral", onPress: action.onPress })
    ),
    ButtonNative(h, look, { label: options.close ?? "Close", tone: "neutral", onPress: options.onClose })
  ]
  return h.view.style(backdrop.view as UiNative.ViewStyle).children(
    h.view.style(viewport.view as UiNative.ViewStyle).children(
      h.view
        .attr("role", "dialog")
        .style(popup.view as UiNative.ViewStyle)
        .children(
          h.view.style(handle.view as UiNative.ViewStyle),
          h.text.style({ ...base, ...(title.text as UiNative.TextStyle) }).children(options.title),
          ...Match.value(options.description).pipe(
            Match.when(undefined, () => []),
            Match.orElse((text) => [
              h.text.style({ ...base, ...(description.text as UiNative.TextStyle) }).children(text)
            ])
          ),
          ...Match.value(options.body).pipe(
            Match.when(undefined, () => []),
            Match.orElse((text) => [
              h.view
                .style(content.view as UiNative.ViewStyle)
                .children(h.text.style({ ...base, ...(content.text as UiNative.TextStyle) }).children(text))
            ])
          ),
          ...Match.value((options.children ?? []).length).pipe(
            Match.when(0, () => []),
            Match.orElse(() => [h.view.style(content.view as UiNative.ViewStyle).children(...(options.children ?? []))])
          ),
          h.view
            .style({ ...(footer.view as UiNative.ViewStyle), flexDirection: "row" })
            .children(...buttons.map((button) => h.view.style({ flexGrow: 1 }).children(button)))
        )
    )
  )
}

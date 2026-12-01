import { Pressable } from "@effect/ui-native/kit/Pressable"
import type * as UiNative from "@effect/ui-native/Native"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import { ButtonNative, type ButtonNativeOptions } from "../../platform/button/button-native.component.ts"
import { ButtonNativeRecipe } from "../../platform/button/button.component.recipe.native.ts"
import { DialogNativeRecipe } from "./dialog.component.recipe.native.ts"

export const DialogNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: {
    readonly title: string
    readonly description?: string | undefined
    readonly body?: string | undefined
    readonly children?: ReadonlyArray<UiNative.NoTextInput<Msg, unknown>> | undefined
    readonly field?: { readonly label: string; readonly value: string } | undefined
    readonly actions?:
      | ReadonlyArray<{
          readonly label: string
          readonly tone?: ButtonNativeOptions<Msg>["tone"]
          readonly onPress?: Msg | undefined
        }>
      | undefined
    readonly closable?: boolean | undefined
    readonly onClose?: Msg | undefined
    readonly size?: "1" | "2" | undefined
    readonly wide?: boolean | undefined
  }
) => {
  const { backdrop, viewport, popup, header, title, description, body, footer, close } = getNativeStyles({
    recipe: DialogNativeRecipe,
    ...look,
    props: { size: options.size, wide: options.wide }
  })
  const base = popup.text as UiNative.TextStyle
  const control = getNativeStyles({ recipe: ButtonNativeRecipe, ...look, props: { tone: "neutral" } }).root
  const actions = options.actions ?? []
  return h.view.style(backdrop.view as UiNative.ViewStyle).children(
    h.view.style(viewport.view as UiNative.ViewStyle).children(
      h.view
        .attr("role", "dialog")
        .style({ ...(popup.view as UiNative.ViewStyle), alignSelf: "center" })
        .children(
          h.view.style(header.view as UiNative.ViewStyle).children(
            h.view.style({ flexDirection: "row", alignItems: "center" }).children(
              h.text
                .style({
                  ...base,
                  ...(title.text as UiNative.TextStyle),
                  flexGrow: (title.view as UiNative.ViewStyle).flexGrow,
                  flexShrink: (title.view as UiNative.ViewStyle).flexShrink
                })
                .children(options.title),
              ...Match.value(options.closable === true).pipe(
                Match.when(true, () => [
                  Pressable(h, { onPress: options.onClose })
                    .attr("role", "button")
                    .attr("accessibilityLabel", "Close")
                    .style(close.view as UiNative.ViewStyle)
                    .children(h.text.style({ ...base, ...(close.text as UiNative.TextStyle) }).children("✕"))
                ]),
                Match.orElse(() => [])
              )
            ),
            ...Match.value(options.description).pipe(
              Match.when(undefined, () => []),
              Match.orElse((text) => [
                h.text.style({ ...base, ...(description.text as UiNative.TextStyle) }).children(text)
              ])
            )
          ),
          ...Match.value(options.body).pipe(
            Match.when(undefined, () => []),
            Match.orElse((text) => [h.text.style({ ...base, ...(body.text as UiNative.TextStyle) }).children(text)])
          ),
          ...Match.value((options.children ?? []).length).pipe(
            Match.when(0, () => []),
            Match.orElse(() => [
              h.view
                .style({ ...(body.view as UiNative.ViewStyle), gap: (header.view as UiNative.ViewStyle).gap })
                .children(...(options.children ?? []))
            ])
          ),
          ...Match.value(options.field).pipe(
            Match.when(undefined, () => []),
            Match.orElse((field) => [
              h.view
                .style({ ...(body.view as UiNative.ViewStyle), gap: (header.view as UiNative.ViewStyle).gap })
                .children(
                  h.text
                    .style({ ...base, ...(body.text as UiNative.TextStyle), fontWeight: "500" })
                    .children(field.label),
                  h.view
                    .style({
                      ...(control.view as UiNative.ViewStyle),
                      backgroundColor: (popup.view as UiNative.ViewStyle).backgroundColor,
                      borderColor: (popup.view as UiNative.ViewStyle).borderColor,
                      alignItems: "flex-start"
                    })
                    .children(h.text.style({ ...base, ...(body.text as UiNative.TextStyle) }).children(field.value))
                )
            ])
          ),
          ...Match.value(actions.length).pipe(
            Match.when(0, () => []),
            Match.orElse(() => [
              h.view.style({ ...(footer.view as UiNative.ViewStyle), flexDirection: "row" }).children(
                ...actions.map((action) =>
                  h.view.style({ flexGrow: 1 }).children(
                    ButtonNative(h, look, {
                      label: action.label,
                      tone: action.tone ?? "neutral",
                      onPress: action.onPress
                    })
                  )
                )
              )
            ])
          )
        )
    )
  )
}

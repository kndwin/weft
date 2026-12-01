import type * as UiNative from "@effect/ui-native/Native"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import { ButtonNative, type ButtonNativeOptions } from "../../platform/button/button-native.component.ts"
import { PopoverNativeRecipe } from "./popover.component.recipe.native.ts"

export const PopoverNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: {
    readonly trigger: string
    readonly tone?: ButtonNativeOptions<Msg>["tone"]
    readonly title?: string | undefined
    readonly description?: string | undefined
    readonly body?: string | undefined
    readonly children?: ReadonlyArray<UiNative.NoTextInput<Msg, unknown>> | undefined
    readonly wide?: boolean | undefined
    readonly onPress?: Msg | undefined
  }
) => {
  const { positioner, popup, title, description, body } = getNativeStyles({
    recipe: PopoverNativeRecipe,
    ...look,
    props: { wide: options.wide }
  })
  const base = popup.text as UiNative.TextStyle
  return h.view.style({ ...(positioner.view as UiNative.ViewStyle), alignItems: "flex-start" }).children(
    ButtonNative(h, look, {
      label: options.trigger,
      tone: options.tone ?? "neutral",
      pressed: true,
      onPress: options.onPress
    }),
    h.view
      .attr("role", "dialog")
      .style(popup.view as UiNative.ViewStyle)
      .children(
        ...Match.value(options.title).pipe(
          Match.when(undefined, () => []),
          Match.orElse((text) => [h.text.style({ ...base, ...(title.text as UiNative.TextStyle) }).children(text)])
        ),
        ...Match.value(options.description).pipe(
          Match.when(undefined, () => []),
          Match.orElse((text) => [
            h.text.style({ ...base, ...(description.text as UiNative.TextStyle) }).children(text)
          ])
        ),
        ...Match.value(options.body === undefined && (options.children ?? []).length === 0).pipe(
          Match.when(true, () => []),
          Match.orElse(() => [
            h.view
              .style(body.view as UiNative.ViewStyle)
              .children(
                ...[options.body ?? []]
                  .flat()
                  .map((line) => h.text.style({ ...base, ...(body.text as UiNative.TextStyle) }).children(line)),
                ...(options.children ?? [])
              )
          ])
        )
      )
  )
}

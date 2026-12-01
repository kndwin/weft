import { Pressable } from "@effect/ui-native/kit/Pressable"
import type * as UiNative from "@effect/ui-native/Native"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import { TextNative } from "../../platform/text/text-native.component.ts"
import { PreviewCardNativeRecipe } from "./preview-card.component.recipe.native.ts"

export const PreviewCardNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: {
    readonly trigger: string
    readonly title: string
    readonly description?: string | undefined
    readonly before?: string | undefined
    readonly after?: string | undefined
    readonly onPress?: Msg | undefined
  }
) => {
  const { trigger, positioner, popup } = getNativeStyles({ recipe: PreviewCardNativeRecipe, ...look })
  const base = popup.text as UiNative.TextStyle
  return h.view.style({ ...(positioner.view as UiNative.ViewStyle), alignItems: "flex-start" }).children(
    Pressable(h, { onPress: options.onPress })
      .attr("role", "link")
      .children(
        h.text
          .style(base)
          .children(
            options.before ?? "",
            h.text.style({ ...base, ...(trigger.text as UiNative.TextStyle) }).children(options.trigger),
            options.after ?? ""
          )
      ),
    h.view
      .attr("role", "dialog")
      .style(popup.view as UiNative.ViewStyle)
      .children(
        TextNative(h, look, { weight: "semibold", children: options.title }),
        ...Match.value(options.description).pipe(
          Match.when(undefined, () => []),
          Match.orElse((text) => [TextNative(h, look, { tone: "muted", children: text })])
        )
      )
  )
}

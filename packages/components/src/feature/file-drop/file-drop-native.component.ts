import { Pressable } from "@effect/ui-native/kit/Pressable"
import type * as UiNative from "@effect/ui-native/Native"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Array, Match } from "effect"
import { FileDropNativeRecipe } from "./file-drop.component.recipe.native.ts"

export const FileDropNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: {
    readonly label: string
    readonly trigger?: string | undefined
    readonly hint?: string | undefined
    readonly over?: boolean | undefined
    readonly disabled?: boolean | undefined
    readonly files?: ReadonlyArray<{ readonly name: string; readonly size?: string | undefined }> | undefined
    readonly onPress?: Msg | undefined
  }
) => {
  const disabled = options.disabled === true
  const getStyles = (hover: boolean) =>
    getNativeStyles({
      recipe: FileDropNativeRecipe,
      ...look,
      states: { over: options.over === true, disabled, hover }
    })
  const { root, label, trigger, hint } = getStyles(false)
  const down = getStyles(true).trigger
  const side = Match.value(trigger.view["height"]).pipe(
    Match.when(Match.number, (n) => n),
    Match.orElse(() => 32)
  )
  const icon = h.view
    .style({
      width: side,
      height: side,
      borderRadius: side / 2,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: Match.value(options.over === true).pipe(
        Match.when(true, () => trigger.view["backgroundColor"]),
        Match.orElse(() => down.view["backgroundColor"])
      )
    } as UiNative.ViewStyle)
    .children(h.text.style(label.text as UiNative.TextStyle).children("↑"))
  const zone = h.view
    .attr("accessibilityLabel", options.label)
    .prop("accessibilityState", { disabled })
    .style(root.view as UiNative.ViewStyle)
    .children(
      icon,
      h.text.style(label.text as UiNative.TextStyle).children(options.label),
      Pressable(h, { onPress: options.onPress, props: { disabled, pressedStyle: down.view as UiNative.ViewStyle } })
        .attr("role", "button")
        .style(trigger.view as UiNative.ViewStyle)
        .children(h.text.style(trigger.text as UiNative.TextStyle).children(options.trigger ?? "Choose files")),
      h.text.style(hint.text as UiNative.TextStyle).children(options.hint ?? "or drop them here")
    )
  const files = options.files ?? []
  return h.view.style({ flexDirection: "column", gap: (root.view as { readonly gap?: number }).gap ?? 0 }).children(
    zone,
    ...Match.value(Array.isReadonlyArrayNonEmpty(files)).pipe(
      Match.when(true, () =>
        files.map((file) =>
          h.view
            .style({ flexDirection: "row", justifyContent: "space-between", alignItems: "center" })
            .children(
              h.text.style({ ...(trigger.text as UiNative.TextStyle), fontWeight: "400" }).children(file.name),
              h.text.style(hint.text as UiNative.TextStyle).children(file.size ?? "")
            )
        )
      ),
      Match.orElse(() => [])
    )
  )
}

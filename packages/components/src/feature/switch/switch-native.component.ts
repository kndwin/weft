import { Pressable } from "@effect/ui-native/kit/Pressable"
import type * as UiNative from "@effect/ui-native/Native"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import { SwitchNativeRecipe } from "./switch.component.recipe.native.ts"

export const SwitchNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: {
    readonly checked: boolean
    readonly label?: string | undefined
    readonly disabled?: boolean | undefined
    readonly onToggle?: Msg | undefined
  }
) => {
  const { root, track, thumb } = getNativeStyles({
    recipe: SwitchNativeRecipe,
    ...look,
    states: { checked: options.checked, disabled: options.disabled === true }
  })
  return Pressable(h, { onPress: options.onToggle, props: { disabled: options.disabled } })
    .attr("role", "switch")
    .prop("accessibilityState", { checked: options.checked, disabled: options.disabled === true })
    .style({ ...(root.view as UiNative.ViewStyle), flexDirection: "row" })
    .children(
      h.view
        .style({
          ...(track.view as UiNative.ViewStyle),
          flexDirection: "row",
          justifyContent: Match.value(options.checked).pipe(
            Match.when(true, () => "flex-end" as const),
            Match.orElse(() => "flex-start" as const)
          )
        })
        .children(h.view.style(thumb.view as UiNative.ViewStyle)),
      h.text.style(root.text as UiNative.TextStyle).children(options.label ?? "")
    )
}

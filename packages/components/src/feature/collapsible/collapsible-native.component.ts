import { Pressable } from "@effect/ui-native/kit/Pressable"
import type * as UiNative from "@effect/ui-native/Native"
import type * as Recipe from "@weft/design-system/recipe"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import { CollapsibleNativeRecipe } from "./collapsible.component.recipe.native.ts"

export const CollapsibleNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: Recipe.Props<typeof CollapsibleNativeRecipe> & {
    readonly open: boolean
    readonly trigger: string
    readonly content?: string | undefined
    readonly children?: ReadonlyArray<UiNative.NoTextInput<Msg, unknown>> | undefined
    readonly disabled?: boolean | undefined
    readonly onToggle?: Msg | undefined
  }
) => {
  const { root, trigger, icon, panel } = getNativeStyles({
    recipe: CollapsibleNativeRecipe,
    ...look,
    props: options,
    states: { open: options.open, disabled: options.disabled === true }
  })
  return h.view.style(root.view as UiNative.ViewStyle).children(
    Pressable(h, { onPress: options.onToggle, props: { disabled: options.disabled } })
      .attr("role", "button")
      .prop("accessibilityState", { expanded: options.open, disabled: options.disabled === true })
      .style(trigger.view as UiNative.ViewStyle)
      .children(
        h.text.style({ ...(trigger.text as UiNative.TextStyle), flexShrink: 1 }).children(options.trigger),
        h.text.style(icon.text as UiNative.TextStyle).children(
          Match.value(options.open).pipe(
            Match.when(true, () => "−"),
            Match.orElse(() => "+")
          )
        )
      ),
    ...Match.value(options.open).pipe(
      Match.when(true, () => [
        h.view
          .style(panel.view as UiNative.ViewStyle)
          .children(
            ...[options.content ?? []]
              .flat()
              .map((text) => h.text.style(panel.text as UiNative.TextStyle).children(text)),
            ...(options.children ?? [])
          )
      ]),
      Match.orElse(() => [])
    )
  )
}

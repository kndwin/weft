import { Pressable } from "@effect/ui-native/kit/Pressable"
import type * as UiNative from "@effect/ui-native/Native"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import { AccordionNativeRecipe } from "./accordion.component.recipe.native.ts"

export const AccordionNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: {
    readonly items: ReadonlyArray<{
      readonly value: string
      readonly title: string
      readonly content: string
      readonly disabled?: boolean | undefined
    }>
    readonly value: ReadonlyArray<string>
    readonly onToggle?: ((value: string) => Msg) | undefined
  }
) => {
  const { root } = getNativeStyles({ recipe: AccordionNativeRecipe, ...look })
  return h.view.style(root.view as UiNative.ViewStyle).children(
    ...options.items.map((entry) => {
      const open = options.value.includes(entry.value)
      const { item, header, trigger, icon, panel, content } = getNativeStyles({
        recipe: AccordionNativeRecipe,
        ...look,
        states: { open, disabled: entry.disabled === true }
      })
      return h.view.style(item.view as UiNative.ViewStyle).children(
        h.view.style(header.view as UiNative.ViewStyle).children(
          Pressable(h, { onPress: options.onToggle?.(entry.value), props: { disabled: entry.disabled } })
            .attr("role", "button")
            .prop("accessibilityState", { expanded: open, disabled: entry.disabled === true })
            .style(trigger.view as UiNative.ViewStyle)
            .children(
              h.text.style({ ...(trigger.text as UiNative.TextStyle), flexShrink: 1 }).children(entry.title),
              h.text.style(icon.text as UiNative.TextStyle).children(
                Match.value(open).pipe(
                  Match.when(true, () => "−"),
                  Match.orElse(() => "+")
                )
              )
            )
        ),
        ...Match.value(open).pipe(
          Match.when(true, () => [
            h.view
              .style(panel.view as UiNative.ViewStyle)
              .children(
                h.view
                  .style(content.view as UiNative.ViewStyle)
                  .children(h.text.style(content.text as UiNative.TextStyle).children(entry.content))
              )
          ]),
          Match.orElse(() => [])
        )
      )
    })
  )
}

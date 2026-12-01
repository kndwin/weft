import { Pressable } from "@effect/ui-native/kit/Pressable"
import type * as UiNative from "@effect/ui-native/Native"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import { ComboboxNativeRecipe } from "./combobox.component.recipe.native.ts"

export const ComboboxNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: {
    readonly label: string
    readonly inputValue: string
    readonly items: ReadonlyArray<{ readonly value: string; readonly label: string; readonly disabled?: boolean }>
    readonly value?: string | null | undefined
    readonly placeholder?: string | undefined
    readonly empty?: string | undefined
    readonly open?: boolean | undefined
    readonly highlighted?: string | undefined
    readonly focused?: boolean | undefined
    readonly disabled?: boolean | undefined
    readonly trigger?: boolean | undefined
    readonly onToggle?: Msg | undefined
    readonly onClear?: Msg | undefined
  }
) => {
  const open = options.open === true
  const typed = options.inputValue !== ""
  const { root, label, group, input, button, popup, empty, indicator } = getNativeStyles({
    recipe: ComboboxNativeRecipe,
    ...look,
    states: { focused: options.focused === true || open, disabled: options.disabled === true }
  })
  const row = (item: { readonly value: string; readonly label: string; readonly disabled?: boolean }) => {
    const selected = item.value === options.value
    const { item: style } = getNativeStyles({
      recipe: ComboboxNativeRecipe,
      ...look,
      states: { highlighted: item.value === options.highlighted, selected, disabled: item.disabled === true }
    })
    return h.view
      .attr("role", "option")
      .prop("accessibilityState", { selected, disabled: item.disabled === true })
      .style({ ...(style.view as UiNative.ViewStyle), flexDirection: "row", justifyContent: "space-between" })
      .children(
        h.text
          .style({ ...(popup.text as UiNative.TextStyle), ...(style.text as UiNative.TextStyle) })
          .children(item.label),
        h.text.style({ ...(popup.text as UiNative.TextStyle), ...(indicator.text as UiNative.TextStyle) }).children(
          Match.value(selected).pipe(
            Match.when(true, () => "✓"),
            Match.orElse(() => "")
          )
        )
      )
  }
  const action = (glyph: string, name: string, onPress: Msg | undefined) =>
    Pressable(h, { onPress, props: { disabled: options.disabled } })
      .attr("role", "button")
      .attr("accessibilityLabel", name)
      .style({ ...(button.view as UiNative.ViewStyle), flexDirection: "row" })
      .children(h.text.style(button.text as UiNative.TextStyle).children(glyph))
  const field = h.view.style({ ...(group.view as UiNative.ViewStyle), flexDirection: "row" }).children(
    h.view
      .attr("role", "textbox")
      .attr("accessibilityLabel", options.label)
      .style(input.view as UiNative.ViewStyle)
      .children(
        h.text
          .prop("numberOfLines", 1)
          .style({
            ...(input.text as UiNative.TextStyle),
            ...Match.value(typed).pipe(
              Match.when(true, () => ({})),
              Match.orElse(() => ({ color: (empty.text as UiNative.TextStyle).color }))
            )
          })
          .children(
            Match.value(typed).pipe(
              Match.when(true, () => options.inputValue),
              Match.orElse(() => options.placeholder ?? "")
            )
          )
      ),
    ...Match.value(typed).pipe(
      Match.when(true, () => [action("×", "Clear", options.onClear)]),
      Match.orElse(() => [])
    ),
    ...Match.value(options.trigger === false).pipe(
      Match.when(true, () => []),
      Match.orElse(() => [
        action(
          Match.value(open).pipe(
            Match.when(true, () => "⌃"),
            Match.orElse(() => "⌄")
          ),
          "Toggle",
          options.onToggle
        )
      ])
    )
  )
  const list = Match.value(options.items.length).pipe(
    Match.when(0, () => [
      h.view
        .style(empty.view as UiNative.ViewStyle)
        .children(h.text.style(empty.text as UiNative.TextStyle).children(options.empty ?? "No results"))
    ]),
    Match.orElse(() => options.items.map(row))
  )
  return h.view.style({ ...(root.view as UiNative.ViewStyle), flexDirection: "column" }).children(
    h.text.style(label.text as UiNative.TextStyle).children(options.label),
    field,
    ...Match.value(open).pipe(
      Match.when(true, () => [
        h.view
          .attr("role", "listbox")
          .style({ ...(popup.view as UiNative.ViewStyle), flexDirection: "column" })
          .children(...list)
      ]),
      Match.orElse(() => [])
    )
  )
}

import { Pressable } from "@effect/ui-native/kit/Pressable"
import type * as UiNative from "@effect/ui-native/Native"
import type * as Recipe from "@weft/design-system/recipe"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Array, Match, Option } from "effect"
import { TextNative } from "../../platform/text/text-native.component.ts"
import { SelectNativeRecipe } from "./select.component.recipe.native.ts"

export const SelectNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: Recipe.Props<typeof SelectNativeRecipe> & {
    readonly value: string | null
    readonly items: ReadonlyArray<{ readonly value: string; readonly label: string; readonly disabled?: boolean }>
    readonly label?: string | undefined
    readonly placeholder?: string | undefined
    readonly open?: boolean | undefined
    readonly highlighted?: string | undefined
    readonly disabled?: boolean | undefined
    readonly onToggle?: Msg | undefined
  }
) => {
  const open = options.open === true
  const picked = Array.findFirst(options.items, (item) => item.value === options.value)
  const { root, trigger, value, icon, popup, indicator } = getNativeStyles({
    recipe: SelectNativeRecipe,
    ...look,
    props: options,
    states: { open, placeholder: Option.isNone(picked), disabled: options.disabled === true }
  })
  const row = (item: { readonly value: string; readonly label: string; readonly disabled?: boolean }) => {
    const selected = item.value === options.value
    const { item: style } = getNativeStyles({
      recipe: SelectNativeRecipe,
      ...look,
      props: options,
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
  return h.view.style({ ...(root.view as UiNative.ViewStyle), flexDirection: "column" }).children(
    ...Match.value(options.label).pipe(
      Match.when(undefined, () => []),
      Match.orElse((text) => [TextNative(h, look, { weight: "semibold", children: text })])
    ),
    Pressable(h, { onPress: options.onToggle, props: { disabled: options.disabled } })
      .attr("role", "combobox")
      .attr("accessibilityLabel", options.label ?? "")
      .prop("accessibilityState", { expanded: open, disabled: options.disabled === true })
      .style({ ...(trigger.view as UiNative.ViewStyle), flexDirection: "row", justifyContent: "space-between" })
      .children(
        h.text
          .style({ ...(trigger.text as UiNative.TextStyle), ...(value.text as UiNative.TextStyle) })
          .prop("numberOfLines", 1)
          .children(
            Option.match(picked, {
              onNone: () => options.placeholder ?? "",
              onSome: (item) => item.label
            })
          ),
        h.text.style(icon.text as UiNative.TextStyle).children(
          Match.value(open).pipe(
            Match.when(true, () => "⌃"),
            Match.orElse(() => "⌄")
          )
        )
      ),
    ...Match.value(open).pipe(
      Match.when(true, () => [
        h.view
          .attr("role", "listbox")
          .style({ ...(popup.view as UiNative.ViewStyle), flexDirection: "column" })
          .children(...options.items.map(row))
      ]),
      Match.orElse(() => [])
    )
  )
}

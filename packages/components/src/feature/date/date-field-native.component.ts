import { Pressable } from "@effect/ui-native/kit/Pressable"
import type * as UiNative from "@effect/ui-native/Native"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Array, Match } from "effect"
import { CalendarNativeRecipe } from "./calendar.component.recipe.native.ts"
import { DateFieldNativeRecipe } from "./date-field.component.recipe.native.ts"
import { getDateSegments } from "./date.pure.ts"
import type { DateSegment } from "./date.schema.ts"

export const DateFieldNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: {
    readonly label: string
    readonly value: string | null
    readonly locale?: string | undefined
    readonly segment?: "day" | "month" | "year" | undefined
    readonly focused?: boolean | undefined
    readonly invalid?: boolean | undefined
    readonly disabled?: boolean | undefined
    readonly trigger?: { readonly open: boolean } | undefined
    readonly onTrigger?: Msg | undefined
  }
) => {
  const disabled = options.disabled === true
  const open = options.trigger?.open === true
  const focused = options.focused === true || options.segment !== undefined
  const { root, label, group, input, trigger } = getNativeStyles({
    recipe: DateFieldNativeRecipe,
    ...look,
    states: { disabled, open, invalid: options.invalid === true, focusVisible: focused }
  })
  const { weekday: muted, header } = getNativeStyles({ recipe: CalendarNativeRecipe, ...look })
  const { day: active } = getNativeStyles({ recipe: CalendarNativeRecipe, ...look, states: { selected: true } })
  const inputView = input.view as UiNative.ViewStyle
  const inputText = input.text as UiNative.TextStyle
  const mutedText = { ...inputText, color: (muted.text as UiNative.TextStyle).color }
  const headerView = header.view as UiNative.ViewStyle
  const inset = Number(headerView.paddingInline ?? 0)
  const piece = (segment: DateSegment) =>
    Match.value(segment.kind === options.segment).pipe(
      Match.when(true, () =>
        h.view
          .style({
            backgroundColor: (active.view as UiNative.ViewStyle).backgroundColor,
            borderRadius: inset,
            paddingHorizontal: inset
          })
          .children(
            h.text.style({ ...inputText, color: (active.text as UiNative.TextStyle).color }).children(segment.text)
          )
      ),
      Match.orElse(() =>
        h.view.style({ paddingHorizontal: inset }).children(
          h.text
            .style(
              Match.value(segment.placeholder).pipe(
                Match.when(true, () => mutedText),
                Match.orElse(() => inputText)
              )
            )
            .children(segment.text)
        )
      )
    )
  const field = h.view
    .attr("role", "group")
    .attr("accessibilityLabel", options.label)
    .style({ ...inputView, flexDirection: "row", alignItems: "center" })
    .children(
      ...Array.flatMap(getDateSegments(options), (segment, index) =>
        Match.value(index).pipe(
          Match.when(0, () => [piece(segment)]),
          Match.orElse(() => [h.text.style(mutedText).children("/"), piece(segment)])
        )
      )
    )
  return h.view.style({ ...(root.view as UiNative.ViewStyle), flexDirection: "column" }).children(
    h.text.style(label.text as UiNative.TextStyle).children(options.label),
    h.view.style({ ...(group.view as UiNative.ViewStyle), flexDirection: "row" }).children(
      field,
      ...Match.value(options.trigger).pipe(
        Match.when(undefined, () => []),
        Match.orElse(() => [
          Pressable(h, { onPress: options.onTrigger, props: { disabled: options.disabled } })
            .attr("role", "button")
            .attr("accessibilityLabel", "Choose date")
            .prop("accessibilityState", { expanded: open, disabled })
            .style({ ...(trigger.view as UiNative.ViewStyle), alignItems: "center", justifyContent: "center" })
            .children(h.text.style(trigger.text as UiNative.TextStyle).children("▦"))
        ])
      )
    )
  )
}

import { Pressable } from "@effect/ui-native/kit/Pressable"
import type * as UiNative from "@effect/ui-native/Native"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import { CalendarNativeRecipe } from "./calendar.component.recipe.native.ts"
import { getCalendarMonth } from "./date.pure.ts"
import type { CalendarDay } from "./date.schema.ts"

export const CalendarNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: {
    readonly month: string
    readonly value?: string | null | undefined
    readonly range?: { readonly start: string; readonly end: string } | null | undefined
    readonly today?: string | undefined
    readonly locale?: string | undefined
    readonly disabled?: boolean | undefined
    readonly framed?: boolean | undefined
    readonly onPrevious?: Msg | undefined
    readonly onNext?: Msg | undefined
  }
) => {
  const disabled = options.disabled === true
  const grid = getCalendarMonth(options)
  const { root, header, heading, nav, weekday, cell } = getNativeStyles({
    recipe: CalendarNativeRecipe,
    ...look,
    states: { disabled }
  })
  const band = getNativeStyles({ recipe: CalendarNativeRecipe, ...look, states: { inRange: true } }).day
    .view as UiNative.ViewStyle
  const rootView = root.view as UiNative.ViewStyle
  const frame = Match.value(options.framed).pipe(
    Match.when(false, () => ({
      ...rootView,
      padding: 0,
      borderWidth: 0,
      backgroundColor: "transparent",
      borderRadius: 0
    })),
    Match.orElse(() => rootView)
  )
  const cellView = cell.view as UiNative.ViewStyle
  const radius = band.borderRadius
  const columnWidth = band.width
  const day = (date: CalendarDay) => {
    const { day: style } = getNativeStyles({
      recipe: CalendarNativeRecipe,
      ...look,
      states: {
        outside: date.outside,
        today: date.today,
        selected: date.selected,
        inRange: date.inRange,
        rangeStart: date.rangeStart,
        rangeEnd: date.rangeEnd,
        disabled
      }
    })
    const spans = date.inRange || date.rangeStart || date.rangeEnd
    const closed = date.rangeStart && date.rangeEnd
    const strip = Match.value(spans && !closed).pipe(
      Match.when(true, () => ({
        backgroundColor: band.backgroundColor,
        ...Match.value(date.rangeStart).pipe(
          Match.when(true, () => ({ borderTopLeftRadius: radius, borderBottomLeftRadius: radius })),
          Match.orElse(() => ({}))
        ),
        ...Match.value(date.rangeEnd).pipe(
          Match.when(true, () => ({ borderTopRightRadius: radius, borderBottomRightRadius: radius })),
          Match.orElse(() => ({}))
        )
      })),
      Match.orElse(() => ({}))
    )
    return h.view
      .style({ ...cellView, ...strip, width: columnWidth, alignItems: "center", justifyContent: "center" })
      .children(
        h.view
          .attr("role", "button")
          .prop("accessibilityState", { selected: date.selected || date.rangeStart || date.rangeEnd, disabled })
          .style({ ...(style.view as UiNative.ViewStyle), alignItems: "center", justifyContent: "center" })
          .children(h.text.style(style.text as UiNative.TextStyle).children(date.label))
      )
  }
  const arrow = (glyph: string, label: string, onPress: Msg | undefined) =>
    Pressable(h, { ...(options.disabled !== true && { onPress: onPress }) })
      .attr("role", "button")
      .attr("accessibilityLabel", label)
      .style({ ...(nav.view as UiNative.ViewStyle), alignItems: "center", justifyContent: "center" })
      .children(h.text.style(nav.text as UiNative.TextStyle).children(glyph))
  return h.view
    .style({ ...frame, flexDirection: "column", alignSelf: "flex-start" })
    .children(
      h.view
        .style({ ...(header.view as UiNative.ViewStyle), flexDirection: "row", justifyContent: "space-between" })
        .children(
          h.text
            .style({ ...(root.text as UiNative.TextStyle), ...(heading.text as UiNative.TextStyle) })
            .children(grid.title),
          h.view
            .style({ flexDirection: "row" })
            .children(arrow("‹", "Previous month", options.onPrevious), arrow("›", "Next month", options.onNext))
        ),
      h.view
        .style({ flexDirection: "column" })
        .children(
          h.view
            .style({ flexDirection: "row" })
            .children(
              ...grid.weekdays.map((name) =>
                h.view
                  .style({ ...(weekday.view as UiNative.ViewStyle), width: columnWidth, alignItems: "center" })
                  .children(h.text.style(weekday.text as UiNative.TextStyle).children(name))
              )
            ),
          ...grid.weeks.map((week) => h.view.style({ flexDirection: "row" }).children(...week.map(day)))
        )
    )
}

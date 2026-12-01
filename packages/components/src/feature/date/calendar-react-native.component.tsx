import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import * as RN from "react-native"
import { CalendarNativeRecipe } from "./calendar.component.recipe.native.ts"
import { getCalendarMonth } from "./date.pure.ts"
import type { CalendarDay } from "./date.schema.ts"

export const CalendarReactNative = ({
  look,
  onPrevious,
  onNext,
  ...options
}: {
  readonly look: Look
  readonly month: string
  readonly value?: string | null | undefined
  readonly range?: { readonly start: string; readonly end: string } | null | undefined
  readonly today?: string | undefined
  readonly locale?: string | undefined
  readonly disabled?: boolean | undefined
  readonly framed?: boolean | undefined
  readonly onPrevious?: (() => void) | undefined
  readonly onNext?: (() => void) | undefined
}) => {
  const disabled = options.disabled === true
  const grid = getCalendarMonth(options)
  const { root, header, heading, nav, weekday, cell } = getNativeStyles({
    recipe: CalendarNativeRecipe,
    ...look,
    states: { disabled }
  })
  const band = getNativeStyles({ recipe: CalendarNativeRecipe, ...look, states: { inRange: true } }).day
    .view as RN.ViewStyle
  const rootView = root.view as RN.ViewStyle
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
  const cellView = cell.view as RN.ViewStyle
  const radius = band.borderRadius
  const columnWidth = band.width
  const day = (date: CalendarDay, index: number) => {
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
    return (
      <RN.View
        key={index}
        style={{ ...cellView, ...strip, width: columnWidth, alignItems: "center", justifyContent: "center" }}
      >
        <RN.View
          role="button"
          accessibilityState={{ selected: date.selected || date.rangeStart || date.rangeEnd, disabled }}
          style={{ ...(style.view as RN.ViewStyle), alignItems: "center", justifyContent: "center" }}
        >
          <RN.Text style={style.text as RN.TextStyle}>{date.label}</RN.Text>
        </RN.View>
      </RN.View>
    )
  }
  const arrow = (glyph: string, label: string, onPress: (() => void) | undefined) => (
    <RN.Pressable
      role="button"
      accessibilityLabel={label}
      disabled={disabled}
      onPress={onPress}
      style={{ ...(nav.view as RN.ViewStyle), alignItems: "center", justifyContent: "center" }}
    >
      <RN.Text style={nav.text as RN.TextStyle}>{glyph}</RN.Text>
    </RN.Pressable>
  )
  return (
    <RN.View style={{ ...frame, flexDirection: "column", alignSelf: "flex-start" }}>
      <RN.View style={{ ...(header.view as RN.ViewStyle), flexDirection: "row", justifyContent: "space-between" }}>
        <RN.Text style={{ ...(root.text as RN.TextStyle), ...(heading.text as RN.TextStyle) }}>{grid.title}</RN.Text>
        <RN.View style={{ flexDirection: "row" }}>
          {arrow("‹", "Previous month", onPrevious)}
          {arrow("›", "Next month", onNext)}
        </RN.View>
      </RN.View>
      <RN.View style={{ flexDirection: "column" }}>
        <RN.View style={{ flexDirection: "row" }}>
          {grid.weekdays.map((name, index) => (
            <RN.View
              key={index}
              style={{ ...(weekday.view as RN.ViewStyle), width: columnWidth, alignItems: "center" }}
            >
              <RN.Text style={weekday.text as RN.TextStyle}>{name}</RN.Text>
            </RN.View>
          ))}
        </RN.View>
        {grid.weeks.map((week, index) => (
          <RN.View key={index} style={{ flexDirection: "row" }}>
            {week.map(day)}
          </RN.View>
        ))}
      </RN.View>
    </RN.View>
  )
}

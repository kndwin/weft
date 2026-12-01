import type { OpenTui } from "@effect/ui-opentui"
import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import { CalendarTuiRecipe } from "./calendar.component.recipe.tui.ts"
import { getCalendarMonth } from "./date.pure.ts"
import type { CalendarDay } from "./date.schema.ts"

const cellWidth = 4

export const CalendarTui = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  options: {
    readonly month: string
    readonly value?: string | null | undefined
    readonly range?: { readonly start: string; readonly end: string } | null | undefined
    readonly today?: string | undefined
    readonly focused?: string | undefined
    readonly locale?: string | undefined
    readonly disabled?: boolean | undefined
    readonly framed?: boolean | undefined
  }
) => {
  const disabled = options.disabled === true
  const grid = getCalendarMonth(options)
  const { root, header, heading, nav, weekday } = getTuiStyles({
    recipe: CalendarTuiRecipe,
    ...look,
    states: { disabled }
  })
  const { border: _border, borderStyle: _style, borderColor: _color, ...unframed } = root.box
  const frame = Match.value(options.framed).pipe(
    Match.when(false, () => ({ ...unframed, paddingLeft: 0, paddingRight: 0 })),
    Match.orElse(() => root.box)
  )
  const cell = (day: CalendarDay) => {
    const { day: style } = getTuiStyles({
      recipe: CalendarTuiRecipe,
      ...look,
      states: {
        outside: day.outside,
        today: day.today,
        selected: day.selected,
        inRange: day.inRange,
        rangeStart: day.rangeStart,
        rangeEnd: day.rangeEnd,
        focusVisible: day.iso === options.focused,
        disabled
      }
    })
    return h.box
      .style({ width: cellWidth, height: 1, flexShrink: 0, backgroundColor: style.box.backgroundColor })
      .children(h.text.style(style.text).children(`${day.label.padStart(cellWidth - 1)} `))
  }
  return h.box
    .style({ ...frame, flexDirection: "column", alignSelf: "flex-start" })
    .children(
      h.box
        .style({ ...header.box, flexDirection: "row", justifyContent: "space-between", width: cellWidth * 7 })
        .children(
          h.text.style(nav.text).children(" ‹"),
          h.text.style(heading.text).children(grid.title),
          h.text.style(nav.text).children("› ")
        ),
      h.box
        .style({ flexDirection: "column", width: cellWidth * 7 })
        .children(
          h.box
            .style({ flexDirection: "row" })
            .children(
              ...grid.weekdays.map((name) =>
                h.box
                  .style({ width: cellWidth, height: 1, flexShrink: 0 })
                  .children(h.text.style(weekday.text).children(`${name.slice(0, 2).padStart(cellWidth - 1)} `))
              )
            ),
          ...grid.weeks.map((week) => h.box.style({ flexDirection: "row" }).children(...week.map(cell)))
        )
    )
}

import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import { TuiBox, TuiText } from "../../platform/opentui-react/opentui-react.component.tsx"
import { CalendarTuiRecipe } from "./calendar.component.recipe.tui.ts"
import { getCalendarMonth } from "./date.pure.ts"
import type { CalendarDay } from "./date.schema.ts"

const cellWidth = 4

export const CalendarReactTui = ({
  look,
  ...options
}: {
  readonly look: Look
  readonly month: string
  readonly value?: string | null | undefined
  readonly range?: { readonly start: string; readonly end: string } | null | undefined
  readonly today?: string | undefined
  readonly focused?: string | undefined
  readonly locale?: string | undefined
  readonly disabled?: boolean | undefined
  readonly framed?: boolean | undefined
}) => {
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
  const cell = (day: CalendarDay, index: number) => {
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
    return (
      <TuiBox
        key={index}
        style={{ width: cellWidth, height: 1, flexShrink: 0, backgroundColor: style.box.backgroundColor }}
      >
        <TuiText style={style.text}>{`${day.label.padStart(cellWidth - 1)} `}</TuiText>
      </TuiBox>
    )
  }
  return (
    <TuiBox style={{ ...frame, flexDirection: "column", alignSelf: "flex-start" }}>
      <TuiBox style={{ ...header.box, flexDirection: "row", justifyContent: "space-between", width: cellWidth * 7 }}>
        <TuiText style={nav.text}>{" ‹"}</TuiText>
        <TuiText style={heading.text}>{grid.title}</TuiText>
        <TuiText style={nav.text}>{"› "}</TuiText>
      </TuiBox>
      <TuiBox style={{ flexDirection: "column", width: cellWidth * 7 }}>
        <TuiBox style={{ flexDirection: "row" }}>
          {grid.weekdays.map((name, index) => (
            <TuiBox key={index} style={{ width: cellWidth, height: 1, flexShrink: 0 }}>
              <TuiText style={weekday.text}>{`${name.slice(0, 2).padStart(cellWidth - 1)} `}</TuiText>
            </TuiBox>
          ))}
        </TuiBox>
        {grid.weeks.map((week, index) => (
          <TuiBox key={index} style={{ flexDirection: "row" }}>
            {week.map(cell)}
          </TuiBox>
        ))}
      </TuiBox>
    </TuiBox>
  )
}

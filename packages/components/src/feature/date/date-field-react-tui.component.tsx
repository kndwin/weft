import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import { Fragment } from "react"
import { TuiBox, TuiText } from "../../platform/opentui-react/opentui-react.component.tsx"
import { CalendarTuiRecipe } from "./calendar.component.recipe.tui.ts"
import { DateFieldTuiRecipe } from "./date-field.component.recipe.tui.ts"
import { getDateSegments } from "./date.pure.ts"
import type { DateSegment } from "./date.schema.ts"

export const DateFieldReactTui = ({
  look,
  ...options
}: {
  readonly look: Look
  readonly label: string
  readonly value: string | null
  readonly locale?: string | undefined
  readonly segment?: "day" | "month" | "year" | undefined
  readonly focused?: boolean | undefined
  readonly invalid?: boolean | undefined
  readonly disabled?: boolean | undefined
  readonly trigger?: { readonly open: boolean } | undefined
}) => {
  const disabled = options.disabled === true
  const open = options.trigger?.open === true
  const focused = options.focused === true || options.segment !== undefined
  const { root, label, group, input, trigger } = getTuiStyles({
    recipe: DateFieldTuiRecipe,
    ...look,
    states: { disabled, open, invalid: options.invalid === true, focusVisible: focused }
  })
  const { weekday: muted } = getTuiStyles({ recipe: CalendarTuiRecipe, ...look })
  const { day: active } = getTuiStyles({ recipe: CalendarTuiRecipe, ...look, states: { selected: true } })
  const tone = (text: { readonly fg?: string; readonly attributes?: number }) => ({
    ...text,
    attributes: (text.attributes ?? 0) | (root.text.attributes ?? 0)
  })
  const piece = (segment: DateSegment) =>
    Match.value(segment.kind === options.segment).pipe(
      Match.when(true, () => (
        <TuiBox style={{ backgroundColor: active.box.backgroundColor }}>
          <TuiText style={active.text}>{segment.text}</TuiText>
        </TuiBox>
      )),
      Match.orElse(() => (
        <TuiText
          style={tone(
            Match.value(segment.placeholder).pipe(
              Match.when(true, () => muted.text),
              Match.orElse(() => input.text)
            )
          )}
        >
          {segment.text}
        </TuiText>
      ))
    )
  const segments = getDateSegments(options)
  const field = (
    <TuiBox style={{ ...input.box, flexDirection: "row", flexGrow: 1 }}>
      {segments.map((segment, index) => (
        <Fragment key={index}>
          {Match.value(index).pipe(
            Match.when(0, () => null),
            Match.orElse(() => <TuiText style={tone(muted.text)}>/</TuiText>)
          )}
          {piece(segment)}
        </Fragment>
      ))}
    </TuiBox>
  )
  return (
    <TuiBox style={{ ...root.box, flexDirection: "column" }}>
      <TuiText style={tone(label.text)}>{options.label}</TuiText>
      <TuiBox style={{ ...group.box, flexDirection: "row" }}>
        {field}
        {Match.value(options.trigger).pipe(
          Match.when(undefined, () => null),
          Match.orElse(() => (
            <TuiBox style={{ ...trigger.box, flexDirection: "row", flexShrink: 0 }}>
              <TuiText style={tone(trigger.text)}>▦</TuiText>
            </TuiBox>
          ))
        )}
      </TuiBox>
    </TuiBox>
  )
}

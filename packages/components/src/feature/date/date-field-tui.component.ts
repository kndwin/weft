import type { OpenTui } from "@effect/ui-opentui"
import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Array, Match } from "effect"
import { CalendarTuiRecipe } from "./calendar.component.recipe.tui.ts"
import { DateFieldTuiRecipe } from "./date-field.component.recipe.tui.ts"
import { getDateSegments } from "./date.pure.ts"
import type { DateSegment } from "./date.schema.ts"

export const DateFieldTui = <Msg>(
  h: OpenTui.H<Msg>,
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
  }
) => {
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
      Match.when(true, () =>
        h.box
          .style({ backgroundColor: active.box.backgroundColor })
          .children(h.text.style(active.text).children(segment.text))
      ),
      Match.orElse(() =>
        h.text
          .style(
            tone(
              Match.value(segment.placeholder).pipe(
                Match.when(true, () => muted.text),
                Match.orElse(() => input.text)
              )
            )
          )
          .children(segment.text)
      )
    )
  const segments = getDateSegments(options)
  const field = h.box.style({ ...input.box, flexDirection: "row", flexGrow: 1 }).children(
    ...Array.flatMap(segments, (segment, index) =>
      Match.value(index).pipe(
        Match.when(0, () => [piece(segment)]),
        Match.orElse(() => [h.text.style(tone(muted.text)).children("/"), piece(segment)])
      )
    )
  )
  return h.box.style({ ...root.box, flexDirection: "column" }).children(
    h.text.style(tone(label.text)).children(options.label),
    h.box.style({ ...group.box, flexDirection: "row" }).children(
      field,
      ...Match.value(options.trigger).pipe(
        Match.when(undefined, () => []),
        Match.orElse(() => [
          h.box
            .style({ ...trigger.box, flexDirection: "row", flexShrink: 0 })
            .children(h.text.style(tone(trigger.text)).children("▦"))
        ])
      )
    )
  )
}

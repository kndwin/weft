import type { OpenTui } from "@effect/ui-opentui"
import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import { CalendarTui } from "./calendar-tui.component.ts"
import { DateFieldTui } from "./date-field-tui.component.ts"
import { DateFieldTuiRecipe } from "./date-field.component.recipe.tui.ts"

export const DatePickerTui = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  options: {
    readonly label: string
    readonly value: string | null
    readonly month: string
    readonly today?: string | undefined
    readonly open?: boolean | undefined
    readonly focused?: boolean | undefined
    readonly highlighted?: string | undefined
    readonly locale?: string | undefined
    readonly disabled?: boolean | undefined
  }
) => {
  const open = options.open === true
  const { popup } = getTuiStyles({ recipe: DateFieldTuiRecipe, ...look, states: { open } })
  return h.box.style({ flexDirection: "column", alignSelf: "flex-start" }).children(
    DateFieldTui(h, look, {
      label: options.label,
      value: options.value,
      locale: options.locale,
      focused: options.focused,
      disabled: options.disabled,
      trigger: { open }
    }),
    ...Match.value(open).pipe(
      Match.when(true, () => [
        h.box.style({ ...popup.box, flexDirection: "column", alignSelf: "flex-start" }).children(
          CalendarTui(h, look, {
            month: options.month,
            value: options.value,
            today: options.today,
            focused: options.highlighted,
            locale: options.locale,
            framed: false
          })
        )
      ]),
      Match.orElse(() => [])
    )
  )
}

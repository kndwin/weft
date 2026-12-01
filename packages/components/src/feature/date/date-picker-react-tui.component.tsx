import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import { TuiBox } from "../../platform/opentui-react/opentui-react.component.tsx"
import { CalendarReactTui } from "./calendar-react-tui.component.tsx"
import { DateFieldReactTui } from "./date-field-react-tui.component.tsx"
import { DateFieldTuiRecipe } from "./date-field.component.recipe.tui.ts"

export const DatePickerReactTui = ({
  look,
  ...options
}: {
  readonly look: Look
  readonly label: string
  readonly value: string | null
  readonly month: string
  readonly today?: string | undefined
  readonly open?: boolean | undefined
  readonly focused?: boolean | undefined
  readonly highlighted?: string | undefined
  readonly locale?: string | undefined
  readonly disabled?: boolean | undefined
}) => {
  const open = options.open === true
  const { popup } = getTuiStyles({ recipe: DateFieldTuiRecipe, ...look, states: { open } })
  return (
    <TuiBox style={{ flexDirection: "column", alignSelf: "flex-start" }}>
      <DateFieldReactTui
        look={look}
        label={options.label}
        value={options.value}
        locale={options.locale}
        focused={options.focused}
        disabled={options.disabled}
        trigger={{ open }}
      />
      {Match.value(open).pipe(
        Match.when(true, () => (
          <TuiBox style={{ ...popup.box, flexDirection: "column", alignSelf: "flex-start" }}>
            <CalendarReactTui
              look={look}
              month={options.month}
              value={options.value}
              today={options.today}
              focused={options.highlighted}
              locale={options.locale}
              framed={false}
            />
          </TuiBox>
        )),
        Match.orElse(() => null)
      )}
    </TuiBox>
  )
}

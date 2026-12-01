import type { OpenTui } from "@effect/ui-opentui"
import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import { CheckboxTui } from "./checkbox-tui.component.ts"
import { CheckboxGroupTuiRecipe } from "./checkbox-group.component.recipe.tui.ts"

export const CheckboxGroupTui = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  options: {
    readonly label: string
    readonly items: ReadonlyArray<{ readonly value: string; readonly label: string }>
    readonly value: ReadonlyArray<string>
    readonly parentLabel?: string | undefined
    readonly disabled?: boolean | undefined
    readonly focused?: string | undefined
  }
) => {
  const disabled = options.disabled === true
  const { root, items } = getTuiStyles({ recipe: CheckboxGroupTuiRecipe, ...look, states: { disabled } })
  const picked = options.items.filter((item) => options.value.includes(item.value)).length
  const members = options.items.map((item) =>
    CheckboxTui(h, look, {
      label: item.label,
      checked: options.value.includes(item.value),
      disabled,
      focused: options.focused === item.value
    })
  )
  return h.box.style({ ...root.box, flexDirection: "column" }).children(
    ...Match.value(options.parentLabel).pipe(
      Match.when(undefined, () => members),
      Match.orElse((text) => [
        CheckboxTui(h, look, {
          label: text,
          checked: picked > 0 && picked === options.items.length,
          indeterminate: picked > 0 && picked < options.items.length,
          disabled,
          focused: options.focused === "parent"
        }),
        h.box.style({ ...items.box, flexDirection: "column" }).children(...members)
      ])
    )
  )
}

import type { OpenTui } from "@effect/ui-opentui"
import type { Look } from "@weft/engine-tui/styles-schema"
import { ComboboxTui } from "./combobox-tui.component.ts"

export const AutocompleteTui = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  options: {
    readonly label: string
    readonly value: string
    readonly items: ReadonlyArray<{ readonly value: string; readonly label: string }>
    readonly placeholder?: string | undefined
    readonly empty?: string | undefined
    readonly open?: boolean | undefined
    readonly highlighted?: string | undefined
    readonly focused?: boolean | undefined
    readonly disabled?: boolean | undefined
  }
) =>
  ComboboxTui(h, look, {
    ...options,
    inputValue: options.value,
    value: null,
    empty: options.empty ?? "No suggestions",
    trigger: false
  })

import type { Look } from "@weft/engine-tui/styles-schema"
import { ComboboxReactTui } from "./combobox-react-tui.component.tsx"

export const AutocompleteReactTui = (options: {
  readonly look: Look
  readonly label: string
  readonly value: string
  readonly items: ReadonlyArray<{ readonly value: string; readonly label: string }>
  readonly placeholder?: string | undefined
  readonly empty?: string | undefined
  readonly open?: boolean | undefined
  readonly highlighted?: string | undefined
  readonly focused?: boolean | undefined
  readonly disabled?: boolean | undefined
}) => (
  <ComboboxReactTui
    {...options}
    inputValue={options.value}
    value={null}
    empty={options.empty ?? "No suggestions"}
    trigger={false}
  />
)

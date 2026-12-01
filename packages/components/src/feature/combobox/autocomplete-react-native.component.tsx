import type { Look } from "@weft/design-system/resolve-schema"
import { ComboboxReactNative } from "./combobox-react-native.component.tsx"

export const AutocompleteReactNative = ({
  value,
  empty,
  onValueChange,
  ...props
}: {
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
  readonly onValueChange?: ((value: string) => void) | undefined
}) => (
  <ComboboxReactNative
    {...props}
    inputValue={value}
    value={null}
    empty={empty ?? "No suggestions"}
    trigger={false}
    onInputValueChange={onValueChange}
  />
)

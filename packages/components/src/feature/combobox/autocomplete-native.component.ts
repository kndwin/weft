import type * as UiNative from "@effect/ui-native/Native"
import type { Look } from "@weft/design-system/resolve-schema"
import { ComboboxNative } from "./combobox-native.component.ts"

export const AutocompleteNative = <Msg>(
  h: UiNative.H<Msg>,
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
    readonly onClear?: Msg | undefined
  }
) =>
  ComboboxNative(h, look, {
    ...options,
    inputValue: options.value,
    value: null,
    empty: options.empty ?? "No suggestions",
    trigger: false
  })

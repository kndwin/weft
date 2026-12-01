import { Combobox as BaseCombobox } from "@base-ui/react/combobox"
import { Field as BaseField } from "@base-ui/react/field"
import * as ReactStyle from "@weft/engine-html-css/react-style"
import { Array, Option } from "effect"
import type { ReactNode } from "react"
import { PopupScrollReact } from "../../platform/popup-scroll/popup-scroll-react.component.tsx"
import { ComboboxWebRecipe } from "./combobox.component.recipe.web.ts"

const Field = ReactStyle.make(ComboboxWebRecipe)(BaseField.Root)
const Label = ReactStyle.make(ComboboxWebRecipe, { slot: "label" })(BaseField.Label)
const Group = ReactStyle.make(ComboboxWebRecipe, { slot: "group" })(BaseCombobox.InputGroup)
const Input = ReactStyle.make(ComboboxWebRecipe, { slot: "input" })(BaseCombobox.Input)
const Clear = ReactStyle.make(ComboboxWebRecipe, { slot: "button" })(BaseCombobox.Clear)
const Trigger = ReactStyle.make(ComboboxWebRecipe, { slot: "button" })(BaseCombobox.Trigger)
const Positioner = ReactStyle.make(ComboboxWebRecipe, { slot: "positioner" })(BaseCombobox.Positioner)
const Popup = ReactStyle.make(ComboboxWebRecipe, { slot: "popup" })(BaseCombobox.Popup)
const Empty = ReactStyle.make(ComboboxWebRecipe, { slot: "empty" })(BaseCombobox.Empty)
const List = ReactStyle.make(ComboboxWebRecipe, { slot: "list" })(BaseCombobox.List)
const Item = ReactStyle.make(ComboboxWebRecipe, { slot: "item" })(BaseCombobox.Item)
const ItemIndicator = ReactStyle.make(ComboboxWebRecipe, { slot: "indicator" })(BaseCombobox.ItemIndicator)

export const ComboboxReact = ({
  label,
  items,
  placeholder,
  empty,
  disabled,
  ...root
}: Omit<
  BaseCombobox.Root.Props<string>,
  "items" | "children" | "multiple" | "itemToStringLabel" | "itemToStringValue"
> & {
  readonly label: ReactNode
  readonly items: ReadonlyArray<{
    readonly value: string
    readonly label: string
    readonly disabled?: boolean | undefined
  }>
  readonly placeholder?: string | undefined
  readonly empty?: ReactNode
}) => {
  const getItem = (value: string) => Array.findFirst(items, (item) => item.value === value)
  const getLabel = (value: string) =>
    getItem(value).pipe(
      Option.map((item) => item.label),
      Option.getOrElse(() => value)
    )
  return (
    <Field disabled={disabled}>
      <BaseCombobox.Root
        {...root}
        disabled={disabled}
        items={items.map((item) => item.value)}
        itemToStringLabel={getLabel}
      >
        <Label>{label}</Label>
        <Group>
          <Input placeholder={placeholder} />
          <Clear aria-label="Clear">×</Clear>
          <Trigger aria-label="Open popup" aria-labelledby={undefined}>
            <BaseCombobox.Icon>▾</BaseCombobox.Icon>
          </Trigger>
        </Group>
        <BaseCombobox.Portal>
          <Positioner sideOffset={4}>
            <Popup>
              <Empty>{empty ?? "No results"}</Empty>
              <PopupScrollReact>
                <List>
                  {(value: string) => (
                    <Item
                      key={value}
                      value={value}
                      disabled={getItem(value).pipe(
                        Option.map((item) => item.disabled === true),
                        Option.getOrElse(() => false)
                      )}
                    >
                      {getLabel(value)}
                      <ItemIndicator>✓</ItemIndicator>
                    </Item>
                  )}
                </List>
              </PopupScrollReact>
            </Popup>
          </Positioner>
        </BaseCombobox.Portal>
      </BaseCombobox.Root>
    </Field>
  )
}

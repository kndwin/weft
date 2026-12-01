import { Autocomplete as BaseAutocomplete } from "@base-ui/react/autocomplete"
import { Field as BaseField } from "@base-ui/react/field"
import * as ReactStyle from "@weft/engine-html-css/react-style"
import type { ReactNode } from "react"
import { PopupScrollReact } from "../../platform/popup-scroll/popup-scroll-react.component.tsx"
import { ComboboxWebRecipe } from "./combobox.component.recipe.web.ts"

const Root = ReactStyle.make(ComboboxWebRecipe)(BaseField.Root)
const Label = ReactStyle.make(ComboboxWebRecipe, { slot: "label" })(BaseField.Label)
const Group = ReactStyle.make(ComboboxWebRecipe, { slot: "group" })(BaseAutocomplete.InputGroup)
const Input = ReactStyle.make(ComboboxWebRecipe, { slot: "input" })(BaseAutocomplete.Input)
const Clear = ReactStyle.make(ComboboxWebRecipe, { slot: "button" })(BaseAutocomplete.Clear)
const Positioner = ReactStyle.make(ComboboxWebRecipe, { slot: "positioner" })(BaseAutocomplete.Positioner)
const Popup = ReactStyle.make(ComboboxWebRecipe, { slot: "popup" })(BaseAutocomplete.Popup)
const Empty = ReactStyle.make(ComboboxWebRecipe, { slot: "empty" })(BaseAutocomplete.Empty)
const List = ReactStyle.make(ComboboxWebRecipe, { slot: "list" })(BaseAutocomplete.List)
const Item = ReactStyle.make(ComboboxWebRecipe, { slot: "item" })(BaseAutocomplete.Item)

export const AutocompleteReact = ({
  label,
  items,
  placeholder,
  empty,
  disabled,
  ...root
}: Omit<
  BaseAutocomplete.Root.Props<{ readonly value: string; readonly label: string }>,
  "items" | "children" | "itemToStringValue"
> & {
  readonly label: ReactNode
  readonly items: ReadonlyArray<{ readonly value: string; readonly label: string }>
  readonly placeholder?: string | undefined
  readonly empty?: ReactNode
}) => (
  <Root disabled={disabled}>
    <BaseAutocomplete.Root {...root} disabled={disabled} items={items} itemToStringValue={(item) => item.value}>
      <Label>{label}</Label>
      <Group>
        <Input placeholder={placeholder} />
        <Clear aria-label="Clear">×</Clear>
      </Group>
      <BaseAutocomplete.Portal>
        <Positioner sideOffset={4}>
          <Popup>
            <Empty>{empty ?? "No suggestions"}</Empty>
            <PopupScrollReact>
              <List>
                {(item: { readonly value: string; readonly label: string }) => (
                  <Item key={item.value} value={item}>
                    {item.label}
                  </Item>
                )}
              </List>
            </PopupScrollReact>
          </Popup>
        </Positioner>
      </BaseAutocomplete.Portal>
    </BaseAutocomplete.Root>
  </Root>
)

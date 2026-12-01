import { Autocomplete as BaseAutocomplete } from "@base-ui/react/autocomplete"
import { Field as BaseField } from "@base-ui/react/field"
import { getRecipeClasses } from "@weft/engine-html-css/Classes"
import type { ReactNode } from "react"
import { PopupScrollReact } from "../../platform/popup-scroll/popup-scroll-react.component.tsx"
import { ComboboxWebRecipe } from "./combobox.component.recipe.web.ts"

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
}) => {
  const classes = getRecipeClasses({ recipe: ComboboxWebRecipe, props: {} })
  return (
    <BaseField.Root disabled={disabled} className={classes.root}>
      <BaseAutocomplete.Root {...root} disabled={disabled} items={items} itemToStringValue={(item) => item.value}>
        <BaseField.Label className={classes.label}>{label}</BaseField.Label>
        <BaseAutocomplete.InputGroup className={classes.group}>
          <BaseAutocomplete.Input className={classes.input} placeholder={placeholder} />
          <BaseAutocomplete.Clear className={classes.button} aria-label="Clear">
            ×
          </BaseAutocomplete.Clear>
        </BaseAutocomplete.InputGroup>
        <BaseAutocomplete.Portal>
          <BaseAutocomplete.Positioner className={classes.positioner} sideOffset={4}>
            <BaseAutocomplete.Popup className={classes.popup}>
              <BaseAutocomplete.Empty className={classes.empty}>{empty ?? "No suggestions"}</BaseAutocomplete.Empty>
              <PopupScrollReact>
                <BaseAutocomplete.List className={classes.list}>
                  {(item: { readonly value: string; readonly label: string }) => (
                    <BaseAutocomplete.Item key={item.value} value={item} className={classes.item}>
                      {item.label}
                    </BaseAutocomplete.Item>
                  )}
                </BaseAutocomplete.List>
              </PopupScrollReact>
            </BaseAutocomplete.Popup>
          </BaseAutocomplete.Positioner>
        </BaseAutocomplete.Portal>
      </BaseAutocomplete.Root>
    </BaseField.Root>
  )
}

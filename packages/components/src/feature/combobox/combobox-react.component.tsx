import { Combobox as BaseCombobox } from "@base-ui/react/combobox"
import { Field as BaseField } from "@base-ui/react/field"
import { getRecipeClasses } from "@weft/engine-html-css/Classes"
import { Array, Option } from "effect"
import type { ReactNode } from "react"
import { PopupScrollReact } from "../../platform/popup-scroll/popup-scroll-react.component.tsx"
import { ComboboxWebRecipe } from "./combobox.component.recipe.web.ts"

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
  const classes = getRecipeClasses({ recipe: ComboboxWebRecipe, props: {} })
  const getItem = (value: string) => Array.findFirst(items, (item) => item.value === value)
  const getLabel = (value: string) =>
    getItem(value).pipe(
      Option.map((item) => item.label),
      Option.getOrElse(() => value)
    )
  return (
    <BaseField.Root disabled={disabled} className={classes.root}>
      <BaseCombobox.Root
        {...root}
        disabled={disabled}
        items={items.map((item) => item.value)}
        itemToStringLabel={getLabel}
      >
        <BaseField.Label className={classes.label}>{label}</BaseField.Label>
        <BaseCombobox.InputGroup className={classes.group}>
          <BaseCombobox.Input className={classes.input} placeholder={placeholder} />
          <BaseCombobox.Clear className={classes.button} aria-label="Clear">
            ×
          </BaseCombobox.Clear>
          <BaseCombobox.Trigger className={classes.button} aria-label="Open popup" aria-labelledby={undefined}>
            <BaseCombobox.Icon>▾</BaseCombobox.Icon>
          </BaseCombobox.Trigger>
        </BaseCombobox.InputGroup>
        <BaseCombobox.Portal>
          <BaseCombobox.Positioner className={classes.positioner} sideOffset={4}>
            <BaseCombobox.Popup className={classes.popup}>
              <BaseCombobox.Empty className={classes.empty}>{empty ?? "No results"}</BaseCombobox.Empty>
              <PopupScrollReact>
                <BaseCombobox.List className={classes.list}>
                  {(value: string) => (
                    <BaseCombobox.Item
                      key={value}
                      value={value}
                      disabled={getItem(value).pipe(
                        Option.map((item) => item.disabled === true),
                        Option.getOrElse(() => false)
                      )}
                      className={classes.item}
                    >
                      {getLabel(value)}
                      <BaseCombobox.ItemIndicator className={classes.indicator}>✓</BaseCombobox.ItemIndicator>
                    </BaseCombobox.Item>
                  )}
                </BaseCombobox.List>
              </PopupScrollReact>
            </BaseCombobox.Popup>
          </BaseCombobox.Positioner>
        </BaseCombobox.Portal>
      </BaseCombobox.Root>
    </BaseField.Root>
  )
}

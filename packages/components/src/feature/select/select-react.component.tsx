import { Select as BaseSelect } from "@base-ui/react/select"
import type * as Recipe from "@weft/design-system/recipe"
import * as ReactStyle from "@weft/engine-html-css/react-style"
import { Match } from "effect"
import { PopupScrollReact } from "../../platform/popup-scroll/popup-scroll-react.component.tsx"
import { SelectWebRecipe } from "./select.component.recipe.web.ts"
import type { SelectItem } from "./select.schema.ts"

const Root = ReactStyle.make(SelectWebRecipe)("div")
const Trigger = ReactStyle.make(SelectWebRecipe, { slot: "trigger" })(BaseSelect.Trigger)
const Value = ReactStyle.make(SelectWebRecipe, { slot: "value" })(BaseSelect.Value)
const Icon = ReactStyle.make(SelectWebRecipe, { slot: "icon" })(BaseSelect.Icon)
const Positioner = ReactStyle.make(SelectWebRecipe, { slot: "positioner" })(BaseSelect.Positioner)
const Popup = ReactStyle.make(SelectWebRecipe, { slot: "popup" })(BaseSelect.Popup)
const Item = ReactStyle.make(SelectWebRecipe, { slot: "item" })(BaseSelect.Item)
const ItemText = ReactStyle.make(SelectWebRecipe, { slot: "itemText" })(BaseSelect.ItemText)
const ItemSwatch = ReactStyle.make(SelectWebRecipe, { slot: "itemSwatch" })("span")
const Indicator = ReactStyle.make(SelectWebRecipe, { slot: "indicator" })(BaseSelect.ItemIndicator)

export const SelectReact = ({
  label,
  items,
  placeholder,
  size,
  ...root
}: Omit<BaseSelect.Root.Props<string>, "items" | "children" | "multiple"> &
  Recipe.Props<typeof SelectWebRecipe> & {
    readonly label: string
    readonly items: ReadonlyArray<SelectItem>
    readonly placeholder?: string | undefined
  }) => (
  <BaseSelect.Root {...root} items={items.map((item) => ({ value: item.value, label: item.label }))}>
    <Root>
      <Trigger size={size} aria-label={label}>
        <Value placeholder={placeholder} />
        <Icon>▾</Icon>
      </Trigger>
      <BaseSelect.Portal>
        <Positioner alignItemWithTrigger={false}>
          <Popup>
            <PopupScrollReact>
              {items.map((item) => (
                <Item key={item.value} value={item.value} disabled={item.disabled}>
                  <ItemText>
                    {Match.value(item.color).pipe(
                      Match.when(undefined, () => null),
                      Match.orElse((swatch) => <ItemSwatch style={{ background: swatch }} aria-hidden="true" />)
                    )}
                    {item.label}
                  </ItemText>
                  <Indicator>✓</Indicator>
                </Item>
              ))}
            </PopupScrollReact>
          </Popup>
        </Positioner>
      </BaseSelect.Portal>
    </Root>
  </BaseSelect.Root>
)

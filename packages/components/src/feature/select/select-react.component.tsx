import { Select as BaseSelect } from "@base-ui/react/select"
import type * as Recipe from "@weft/design-system/Recipe"
import { composeClassName, getRecipeClasses } from "@weft/engine-html-css/Classes"
import { Match } from "effect"
import { PopupScrollReact } from "../../platform/popup-scroll/popup-scroll-react.component.tsx"
import { SelectWebRecipe } from "./select.component.recipe.web.ts"
import type { SelectItem } from "./select.schema.ts"

export const SelectReact = ({
  label,
  items,
  placeholder,
  size,
  className,
  ...root
}: Omit<BaseSelect.Root.Props<string>, "items" | "children" | "multiple"> &
  Recipe.Props<typeof SelectWebRecipe> & {
    readonly label: string
    readonly items: ReadonlyArray<SelectItem>
    readonly placeholder?: string | undefined
    readonly className?: string | undefined
  }) => {
  const classes = getRecipeClasses({ recipe: SelectWebRecipe, props: { size } })
  return (
    <BaseSelect.Root {...root} items={items.map((item) => ({ value: item.value, label: item.label }))}>
      <div className={composeClassName({ parts: [classes.root, className] })}>
        <BaseSelect.Trigger className={classes.trigger} aria-label={label}>
          <BaseSelect.Value className={classes.value} placeholder={placeholder} />
          <BaseSelect.Icon className={classes.icon}>▾</BaseSelect.Icon>
        </BaseSelect.Trigger>
        <BaseSelect.Portal>
          <BaseSelect.Positioner className={classes.positioner} alignItemWithTrigger={false}>
            <BaseSelect.Popup className={classes.popup}>
              <PopupScrollReact>
                {items.map((item) => (
                  <BaseSelect.Item
                    key={item.value}
                    value={item.value}
                    disabled={item.disabled}
                    className={classes.item}
                  >
                    <BaseSelect.ItemText className={classes.itemText}>
                      {Match.value(item.color).pipe(
                        Match.when(undefined, () => null),
                        Match.orElse((swatch) => (
                          <span className={classes.itemSwatch} style={{ background: swatch }} aria-hidden="true" />
                        ))
                      )}
                      {item.label}
                    </BaseSelect.ItemText>
                    <BaseSelect.ItemIndicator className={classes.indicator}>✓</BaseSelect.ItemIndicator>
                  </BaseSelect.Item>
                ))}
              </PopupScrollReact>
            </BaseSelect.Popup>
          </BaseSelect.Positioner>
        </BaseSelect.Portal>
      </div>
    </BaseSelect.Root>
  )
}

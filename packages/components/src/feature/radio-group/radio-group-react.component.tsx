import { Radio as BaseRadio } from "@base-ui/react/radio"
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group"
import type * as Recipe from "@weft/design-system/Recipe"
import { composeClassName, getRecipeClasses } from "@weft/engine-html-css/Classes"
import type { ReactNode } from "react"
import { RadioGroupWebRecipe } from "./radio-group.component.recipe.web.ts"

export const RadioGroupReact = ({
  label,
  items,
  orientation,
  className,
  ...root
}: Omit<BaseRadioGroup.Props<string | null>, "className" | "render" | "children"> &
  Recipe.Props<typeof RadioGroupWebRecipe> & {
    readonly label: string
    readonly items: ReadonlyArray<{
      readonly value: string
      readonly label: ReactNode
      readonly disabled?: boolean | undefined
    }>
    readonly className?: string | undefined
  }) => {
  const classes = getRecipeClasses({ recipe: RadioGroupWebRecipe, props: { orientation } })
  return (
    <BaseRadioGroup {...root} aria-label={label} className={composeClassName({ parts: [classes.root, className] })}>
      {items.map((item) => (
        <label key={item.value} className={classes.item}>
          <BaseRadio.Root value={item.value} disabled={item.disabled} className={classes.radio}>
            <BaseRadio.Indicator className={classes.indicator} />
          </BaseRadio.Root>
          {item.label}
        </label>
      ))}
    </BaseRadioGroup>
  )
}

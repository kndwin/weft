import { Toggle as BaseToggle } from "@base-ui/react/toggle"
import { ToggleGroup as BaseToggleGroup } from "@base-ui/react/toggle-group"
import type * as Recipe from "@weft/design-system/Recipe"
import { getRecipeClasses } from "@weft/engine-html-css/Classes"
import type { ReactNode } from "react"
import { ToggleWebRecipe } from "./toggle.component.recipe.web.ts"
import { ToggleGroupWebRecipe } from "./toggle-group.component.recipe.web.ts"

export const ToggleGroupReact = ({
  label,
  items,
  size,
  ...root
}: Omit<BaseToggleGroup.Props, "className" | "render" | "children"> &
  Recipe.Props<typeof ToggleWebRecipe> & {
    readonly label: string
    readonly items: ReadonlyArray<{
      readonly value: string
      readonly label: ReactNode
      readonly disabled?: boolean | undefined
    }>
  }) => {
  const classes = getRecipeClasses({ recipe: ToggleGroupWebRecipe, props: {} })
  const item = getRecipeClasses({ recipe: ToggleWebRecipe, props: { size } })
  return (
    <BaseToggleGroup {...root} aria-label={label} className={classes.root}>
      {items.map((entry) => (
        <BaseToggle key={entry.value} value={entry.value} disabled={entry.disabled} className={item.root}>
          {entry.label}
        </BaseToggle>
      ))}
    </BaseToggleGroup>
  )
}

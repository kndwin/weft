import { Toggle as BaseToggle } from "@base-ui/react/toggle"
import type * as Recipe from "@weft/design-system/Recipe"
import { composeClassName, getRecipeClasses } from "@weft/engine-html-css/Classes"
import { ToggleWebRecipe } from "./toggle.component.recipe.web.ts"

export const ToggleReact = ({
  size,
  label,
  className,
  ...root
}: Omit<BaseToggle.Props, "className" | "render"> &
  Recipe.Props<typeof ToggleWebRecipe> & {
    readonly label?: string | undefined
    readonly className?: string | undefined
  }) => (
  <BaseToggle
    {...root}
    aria-label={label}
    className={composeClassName({
      parts: [getRecipeClasses({ recipe: ToggleWebRecipe, props: { size } }).root, className]
    })}
  />
)

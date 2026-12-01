import { Input as BaseInput } from "@base-ui/react/input"
import type * as Recipe from "@weft/design-system/Recipe"
import { composeClassName, getRecipeClasses } from "@weft/engine-html-css/Classes"
import { InputWebRecipe } from "./input.component.recipe.web.ts"

export const InputReact = ({
  size,
  label,
  className,
  ...root
}: Omit<BaseInput.Props, "className" | "render" | "size"> &
  Recipe.Props<typeof InputWebRecipe> & {
    readonly label?: string | undefined
    readonly className?: string | undefined
  }) => (
  <BaseInput
    {...root}
    aria-label={label}
    className={composeClassName({
      parts: [getRecipeClasses({ recipe: InputWebRecipe, props: { size } }).root, className]
    })}
  />
)

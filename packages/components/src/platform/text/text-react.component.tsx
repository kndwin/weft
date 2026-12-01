import type * as Recipe from "@weft/design-system/Recipe"
import { composeClassName, getRecipeClasses } from "@weft/engine-html-css/Classes"
import type { ElementType, HTMLAttributes } from "react"
import { TextBaseRecipe } from "./text.component.recipe.ts"

export const TextReact = ({
  as: Component = "span",
  size,
  tone,
  weight,
  mono,
  truncate,
  caps,
  className,
  ...element
}: Omit<HTMLAttributes<HTMLElement>, "className"> &
  Recipe.Props<typeof TextBaseRecipe> & {
    readonly as?: ElementType | undefined
    readonly className?: string | undefined
  }) => {
  const classes = getRecipeClasses({ recipe: TextBaseRecipe, props: { size, tone, weight, mono, truncate, caps } })
  return <Component {...element} className={composeClassName({ parts: [classes.root, className] })} />
}

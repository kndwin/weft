import type * as Recipe from "@weft/design-system/Recipe"
import { composeClassName, getRecipeClasses } from "@weft/engine-html-css/Classes"
import type { ElementType, HTMLAttributes } from "react"
import { CenterWebRecipe } from "./center.component.recipe.web.ts"

export const CenterReact = ({
  as: Component = "div",
  fill,
  className,
  ...element
}: Omit<HTMLAttributes<HTMLElement>, "className"> &
  Recipe.Props<typeof CenterWebRecipe> & {
    readonly as?: ElementType | undefined
    readonly className?: string | undefined
  }) => {
  const classes = getRecipeClasses({ recipe: CenterWebRecipe, props: { fill } })
  return <Component {...element} className={composeClassName({ parts: [classes.root, className] })} />
}

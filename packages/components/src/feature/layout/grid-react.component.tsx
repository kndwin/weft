import type * as Recipe from "@weft/design-system/Recipe"
import { composeClassName, getRecipeClasses } from "@weft/engine-html-css/Classes"
import type { ElementType, HTMLAttributes } from "react"
import { GridSpanWebRecipe, GridWebRecipe } from "./grid.component.recipe.web.ts"

type ElementProps = Omit<HTMLAttributes<HTMLElement>, "className"> & {
  readonly as?: ElementType | undefined
  readonly className?: string | undefined
}

export const GridReact = ({
  as: Component = "div",
  columns,
  gap,
  stack,
  className,
  ...element
}: ElementProps & Recipe.Props<typeof GridWebRecipe>) => {
  const classes = getRecipeClasses({ recipe: GridWebRecipe, props: { columns, gap, stack } })
  return <Component {...element} className={composeClassName({ parts: [classes.root, className] })} />
}

export const GridSpanReact = ({
  as: Component = "div",
  span,
  className,
  ...element
}: ElementProps & Recipe.Props<typeof GridSpanWebRecipe>) => {
  const classes = getRecipeClasses({ recipe: GridSpanWebRecipe, props: { span } })
  return <Component {...element} className={composeClassName({ parts: [classes.root, className] })} />
}

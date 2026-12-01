import type * as Recipe from "@weft/design-system/Recipe"
import { composeClassName, getRecipeClasses } from "@weft/engine-html-css/Classes"
import type { ElementType, HTMLAttributes } from "react"
import { SectionWebRecipe } from "./section.component.recipe.web.ts"

export const SectionReact = ({
  as: Component = "section",
  gap,
  pad,
  surface,
  divided,
  className,
  ...element
}: Omit<HTMLAttributes<HTMLElement>, "className"> &
  Recipe.Props<typeof SectionWebRecipe> & {
    readonly as?: ElementType | undefined
    readonly className?: string | undefined
  }) => {
  const classes = getRecipeClasses({ recipe: SectionWebRecipe, props: { gap, pad, surface, divided } })
  return <Component {...element} className={composeClassName({ parts: [classes.root, className] })} />
}

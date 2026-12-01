import type * as Recipe from "@weft/design-system/Recipe"
import { composeClassName, getRecipeClasses } from "@weft/engine-html-css/Classes"
import type { ElementType, HTMLAttributes } from "react"
import { SwatchWebRecipe } from "./swatch.component.recipe.web.ts"

export const SwatchReact = ({
  as: Component = "span",
  color,
  size,
  round,
  className,
  style,
  ...element
}: Omit<HTMLAttributes<HTMLElement>, "className" | "color"> &
  Recipe.Props<typeof SwatchWebRecipe> & {
    readonly color: string
    readonly as?: ElementType | undefined
    readonly className?: string | undefined
  }) => {
  const classes = getRecipeClasses({ recipe: SwatchWebRecipe, props: { size, round } })
  return (
    <Component
      {...element}
      style={{ ...style, background: color }}
      aria-hidden="true"
      className={composeClassName({ parts: [classes.root, className] })}
    />
  )
}

import type * as Recipe from "@weft/design-system/Recipe"
import { composeClassName, getRecipeClasses } from "@weft/engine-html-css/Classes"
import type { ElementType, HTMLAttributes } from "react"
import { StackBaseRecipe, StackItemBaseRecipe } from "./stack.component.recipe.ts"

type ElementProps = Omit<HTMLAttributes<HTMLElement>, "className"> & {
  readonly as?: ElementType | undefined
  readonly className?: string | undefined
}

type StackProps = ElementProps & Recipe.Props<typeof StackBaseRecipe>

export const StackReact = ({
  as: Component = "div",
  direction,
  gap,
  align,
  justify,
  wrap,
  className,
  ...element
}: StackProps) => {
  const classes = getRecipeClasses({ recipe: StackBaseRecipe, props: { direction, gap, align, justify, wrap } })
  return <Component {...element} className={composeClassName({ parts: [classes.root, className] })} />
}

export const StackItemReact = ({
  as: Component = "div",
  grow,
  fixed,
  fill,
  className,
  ...element
}: ElementProps & Recipe.Props<typeof StackItemBaseRecipe>) => {
  const classes = getRecipeClasses({ recipe: StackItemBaseRecipe, props: { grow, fixed, fill } })
  return <Component {...element} className={composeClassName({ parts: [classes.root, className] })} />
}

export const HStackReact = (props: Omit<StackProps, "direction">) => (
  <StackReact align="center" {...props} direction="row" />
)

export const VStackReact = (props: Omit<StackProps, "direction">) => <StackReact {...props} direction="column" />

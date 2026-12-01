import type * as Recipe from "@weft/design-system/Recipe"
import { composeClassName, getRecipeClasses } from "@weft/engine-html-css/Classes"
import type { ElementType, HTMLAttributes } from "react"
import {
  LayoutContentWebRecipe,
  LayoutFooterWebRecipe,
  LayoutHeaderWebRecipe,
  LayoutPanelWebRecipe,
  LayoutSlotWebRecipe,
  LayoutWebRecipe
} from "./layout.component.recipe.web.ts"

type ElementProps = Omit<HTMLAttributes<HTMLElement>, "className"> & {
  readonly as?: ElementType | undefined
  readonly className?: string | undefined
}

export const LayoutReact = ({ as: Component = "div", className, ...element }: ElementProps) => {
  const classes = getRecipeClasses({ recipe: LayoutWebRecipe, props: {} })
  return <Component {...element} className={composeClassName({ parts: [classes.root, className] })} />
}

export const LayoutHeaderReact = ({ as: Component = "header", className, ...element }: ElementProps) => {
  const classes = getRecipeClasses({ recipe: LayoutHeaderWebRecipe, props: {} })
  return <Component {...element} className={composeClassName({ parts: [classes.root, className] })} />
}

export const LayoutPanelReact = ({
  as: Component = "aside",
  side,
  flush,
  drawer,
  collapse,
  className,
  ...element
}: ElementProps & Recipe.Props<typeof LayoutPanelWebRecipe>) => {
  const classes = getRecipeClasses({ recipe: LayoutPanelWebRecipe, props: { side, flush, drawer, collapse } })
  return <Component {...element} className={composeClassName({ parts: [classes.root, className] })} />
}

export const LayoutContentReact = ({ as: Component = "main", className, ...element }: ElementProps) => {
  const classes = getRecipeClasses({ recipe: LayoutContentWebRecipe, props: {} })
  return <Component {...element} className={composeClassName({ parts: [classes.root, className] })} />
}

export const LayoutFooterReact = ({ as: Component = "footer", className, ...element }: ElementProps) => {
  const classes = getRecipeClasses({ recipe: LayoutFooterWebRecipe, props: {} })
  return <Component {...element} className={composeClassName({ parts: [classes.root, className] })} />
}

export const LayoutSlotReact = ({
  as: Component = "div",
  show,
  className,
  ...element
}: ElementProps & Recipe.Props<typeof LayoutSlotWebRecipe>) => {
  const classes = getRecipeClasses({ recipe: LayoutSlotWebRecipe, props: { show } })
  return <Component {...element} className={composeClassName({ parts: [classes.root, className] })} />
}

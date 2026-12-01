import { Fieldset as BaseFieldset } from "@base-ui/react/fieldset"
import { getRecipeClasses } from "@weft/engine-html-css/Classes"
import type { ReactNode } from "react"
import { FieldsetWebRecipe } from "./fieldset.component.recipe.web.ts"

export const FieldsetReact = ({
  legend,
  children,
  ...root
}: Omit<BaseFieldset.Root.Props, "className" | "render" | "children"> & {
  readonly legend: ReactNode
  readonly children?: ReactNode
}) => {
  const classes = getRecipeClasses({ recipe: FieldsetWebRecipe, props: {} })
  return (
    <BaseFieldset.Root {...root} className={classes.root}>
      <BaseFieldset.Legend className={classes.legend}>{legend}</BaseFieldset.Legend>
      {children}
    </BaseFieldset.Root>
  )
}

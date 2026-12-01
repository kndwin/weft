import { Fieldset as BaseFieldset } from "@base-ui/react/fieldset"
import * as ReactStyle from "@weft/engine-html-css/react-style"
import type { ReactNode } from "react"
import { FieldsetWebRecipe } from "./fieldset.component.recipe.web.ts"

const Root = ReactStyle.make(FieldsetWebRecipe)(BaseFieldset.Root)
const Legend = ReactStyle.make(FieldsetWebRecipe, { slot: "legend" })(BaseFieldset.Legend)

export const FieldsetReact = ({
  legend,
  children,
  ...root
}: Omit<ReactStyle.PropsOf<typeof Root>, "render" | "children" | "as"> & {
  readonly legend: ReactNode
  readonly children?: ReactNode
}) => (
  <Root {...root}>
    <Legend>{legend}</Legend>
    {children}
  </Root>
)

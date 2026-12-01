import * as ReactStyle from "@weft/engine-html-css/react-style"
import { SwatchWebRecipe } from "./swatch.component.recipe.web.ts"

const Root = ReactStyle.make(SwatchWebRecipe)("span")

export const SwatchReact = ({
  color,
  style,
  ...element
}: Omit<ReactStyle.PropsOf<typeof Root>, "color"> & { readonly color: string }) => (
  <Root {...element} style={{ ...style, background: color }} aria-hidden="true" />
)

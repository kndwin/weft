import * as Element from "@weft/engine-html-css/Element"
import { SwatchWebRecipe } from "./swatch.component.recipe.web.ts"

interface Attrs {
  attr(name: string, value: string | undefined): Attrs
}

const Root = Element.make(SwatchWebRecipe)

export const Swatch = <E extends Element.Classable>(
  element: E,
  options: Element.StyledOptions<typeof SwatchWebRecipe> & { readonly color: string }
): Element.Classed<E> =>
  (Root(element, options) as unknown as Attrs)
    .attr("style", `background:${options.color}`)
    .attr("aria-hidden", "true") as Element.Classed<E>

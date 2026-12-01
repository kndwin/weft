import * as EffectStyle from "@weft/engine-html-css/EffectStyle"
import { SwatchWebRecipe } from "./swatch.component.recipe.web.ts"

interface Attrs {
  attr(name: string, value: string | undefined): Attrs
}

const Root = EffectStyle.make(SwatchWebRecipe)

export const Swatch = <E extends EffectStyle.Classable>(
  element: E,
  options: EffectStyle.StyledOptions<typeof SwatchWebRecipe> & { readonly color: string }
): EffectStyle.Classed<E> =>
  (Root(element, options) as unknown as Attrs)
    .attr("style", `background:${options.color}`)
    .attr("aria-hidden", "true") as EffectStyle.Classed<E>

import * as EffectUIStyle from "@weft/engine-html-css/effect-ui-style"
import { SwatchWebRecipe } from "./swatch.component.recipe.web.ts"

interface Attrs {
  attr(name: string, value: string | undefined): Attrs
}

const Root = EffectUIStyle.make(SwatchWebRecipe)

export const Swatch = <E extends EffectUIStyle.Classable>(
  element: E,
  options: EffectUIStyle.StyledOptions<typeof SwatchWebRecipe> & { readonly color: string }
): EffectUIStyle.Classed<E> =>
  (Root(element, options) as unknown as Attrs)
    .attr("style", `background:${options.color}`)
    .attr("aria-hidden", "true") as EffectUIStyle.Classed<E>

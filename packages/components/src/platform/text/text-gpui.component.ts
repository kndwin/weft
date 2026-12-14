import type * as Recipe from "@weft/design-system/recipe"
import type { Look } from "@weft/design-system/resolve-schema"
import { getGpuiStyles } from "@weft/engine-gpui/styles"
import { Match } from "effect"
import type { Gpui } from "effect-gpui"
import { TextGpuiRecipe } from "./text.component.recipe.gpui.ts"

export type TextGpuiOptions = Recipe.Props<typeof TextGpuiRecipe> & { readonly children: string }

export const TextGpui = <Msg>(h: Gpui.H<Msg>, look: Look, options: TextGpuiOptions) => {
  const { root } = getGpuiStyles({ recipe: TextGpuiRecipe, ...look, props: options })
  return h.div.style(root.style).children(
    Match.value(options.caps).pipe(
      Match.when(true, () => options.children.toUpperCase()),
      Match.orElse(() => options.children)
    )
  )
}

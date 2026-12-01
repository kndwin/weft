import type { OpenTui } from "@effect/ui-opentui"
import type * as Recipe from "@weft/design-system/recipe"
import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import { TextTuiRecipe } from "./text.component.recipe.tui.ts"

export type TextTuiOptions = Recipe.Props<typeof TextTuiRecipe> & { readonly children: string }

export const TextTui = <Msg>(h: OpenTui.H<Msg>, look: Look, options: TextTuiOptions) => {
  const { root } = getTuiStyles({ recipe: TextTuiRecipe, ...look, props: options })
  return h.text.style(root.text).children(
    Match.value(root.uppercase).pipe(
      Match.when(true, () => options.children.toUpperCase()),
      Match.orElse(() => options.children)
    )
  )
}

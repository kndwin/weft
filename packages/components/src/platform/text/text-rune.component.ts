import type * as Rune from "@just-be/effect-rune"
import type * as Recipe from "@weft/design-system/recipe"
import type { Look } from "@weft/design-system/resolve-schema"
import { getRuneStyles } from "@weft/engine-rune/styles"
import { Match } from "effect"
import type * as View from "effect/ui/View"
import { TextRuneRecipe } from "./text.component.recipe.rune.ts"

export type TextRuneOptions = Recipe.Props<typeof TextRuneRecipe> & { readonly children: string }

export const TextRune = <Msg>(h: View.WithTags<Msg, unknown, Rune.Elements>, look: Look, options: TextRuneOptions) => {
  const { root } = getRuneStyles({ recipe: TextRuneRecipe, ...look, props: options })
  return h.text.style(root.style).children(
    Match.value(options.caps).pipe(
      Match.when(true, () => options.children.toUpperCase()),
      Match.orElse(() => options.children)
    )
  )
}

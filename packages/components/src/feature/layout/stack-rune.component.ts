import type * as Rune from "@just-be/effect-rune"
import type * as Recipe from "@weft/design-system/recipe"
import type { Look } from "@weft/design-system/resolve-schema"
import { getRuneStyles } from "@weft/engine-rune/styles"
import type * as View from "effect/ui/View"
import { StackItemRuneRecipe, StackRuneRecipe } from "./stack.component.recipe.rune.ts"

export type StackRuneOptions<Msg> = Omit<Recipe.Props<typeof StackRuneRecipe>, "direction"> & {
  readonly children?: ReadonlyArray<View.Input<Msg, unknown>> | undefined
}

export const StackRune = <Msg>(
  h: View.WithTags<Msg, unknown, Rune.Elements>,
  look: Look,
  options: Recipe.Props<typeof StackRuneRecipe> & {
    readonly children?: ReadonlyArray<View.Input<Msg, unknown>> | undefined
  }
) => {
  const { root } = getRuneStyles({ recipe: StackRuneRecipe, ...look, props: options })
  return h[root.container].style(root.style).children(...(options.children ?? []))
}

export const HStackRune = <Msg>(
  h: View.WithTags<Msg, unknown, Rune.Elements>,
  look: Look,
  options: StackRuneOptions<Msg>
) => StackRune(h, look, { align: "center", ...options, direction: "row" })

export const VStackRune = <Msg>(
  h: View.WithTags<Msg, unknown, Rune.Elements>,
  look: Look,
  options: StackRuneOptions<Msg>
) => StackRune(h, look, { ...options, direction: "column" })

export const StackItemRune = <Msg>(
  h: View.WithTags<Msg, unknown, Rune.Elements>,
  look: Look,
  options: Recipe.Props<typeof StackItemRuneRecipe> & {
    readonly children?: ReadonlyArray<View.Input<Msg, unknown>> | undefined
  }
) => {
  const { root } = getRuneStyles({ recipe: StackItemRuneRecipe, ...look, props: options })
  return h.col.style(root.style).children(...(options.children ?? []))
}

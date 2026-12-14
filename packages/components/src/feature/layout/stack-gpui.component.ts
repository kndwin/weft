import type * as Recipe from "@weft/design-system/recipe"
import type { Look } from "@weft/design-system/resolve-schema"
import { getGpuiStyles } from "@weft/engine-gpui/styles"
import type { Gpui } from "effect-gpui"
import type * as View from "effect/ui/View"
import { StackGpuiRecipe, StackItemGpuiRecipe } from "./stack.component.recipe.gpui.ts"

export type StackGpuiOptions<Msg> = Omit<Recipe.Props<typeof StackGpuiRecipe>, "direction"> & {
  readonly children?: ReadonlyArray<View.Input<Msg, unknown>> | undefined
}

export const StackGpui = <Msg>(
  h: Gpui.H<Msg>,
  look: Look,
  options: Recipe.Props<typeof StackGpuiRecipe> & {
    readonly children?: ReadonlyArray<View.Input<Msg, unknown>> | undefined
  }
) => {
  const { root } = getGpuiStyles({ recipe: StackGpuiRecipe, ...look, props: options })
  return h[root.container].style(root.style).children(...(options.children ?? []))
}

export const HStackGpui = <Msg>(h: Gpui.H<Msg>, look: Look, options: StackGpuiOptions<Msg>) =>
  StackGpui(h, look, { align: "center", ...options, direction: "row" })

export const VStackGpui = <Msg>(h: Gpui.H<Msg>, look: Look, options: StackGpuiOptions<Msg>) =>
  StackGpui(h, look, { ...options, direction: "column" })

export const StackItemGpui = <Msg>(
  h: Gpui.H<Msg>,
  look: Look,
  options: Recipe.Props<typeof StackItemGpuiRecipe> & {
    readonly children?: ReadonlyArray<View.Input<Msg, unknown>> | undefined
  }
) => {
  const { root } = getGpuiStyles({ recipe: StackItemGpuiRecipe, ...look, props: options })
  return h.column.style(root.style).children(...(options.children ?? []))
}

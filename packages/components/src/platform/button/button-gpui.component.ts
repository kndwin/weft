import type * as Recipe from "@weft/design-system/recipe"
import type { Look } from "@weft/design-system/resolve-schema"
import { getGpuiStyles } from "@weft/engine-gpui/styles"
import { Match } from "effect"
import type { Gpui } from "effect-gpui"
import { ButtonGpuiRecipe } from "./button.component.recipe.gpui.ts"

export type ButtonGpuiOptions<Msg> = Recipe.Props<typeof ButtonGpuiRecipe> & {
  readonly label: string
  readonly onPress?: Msg | undefined
  readonly disabled?: boolean
  readonly pressed?: boolean
}

export const ButtonGpui = <Msg>(h: Gpui.H<Msg>, look: Look, options: ButtonGpuiOptions<Msg>) => {
  const { root } = getGpuiStyles({
    recipe: ButtonGpuiRecipe,
    ...look,
    props: options,
    states: { disabled: options.disabled === true, pressed: options.pressed === true }
  })
  const button = h.button.style(root.style).children(options.label)
  return Match.value(options.onPress).pipe(
    Match.when(
      () => options.disabled === true,
      () => button
    ),
    Match.when(undefined, () => button),
    Match.orElse((message) => button.on("click", message))
  )
}

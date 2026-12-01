import type { OpenTui } from "@effect/ui-opentui"
import type * as Recipe from "@weft/design-system/recipe"
import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { SectionTui } from "./section-tui.component.ts"
import { StackTuiRecipe } from "./stack.component.recipe.tui.ts"

export const StackTui = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  options: Recipe.Props<typeof StackTuiRecipe> & {
    readonly items?: ReadonlyArray<string> | undefined
    readonly children?: ReadonlyArray<OpenTui.NoTextInput<Msg, unknown>> | undefined
  }
) => {
  const { root } = getTuiStyles({ recipe: StackTuiRecipe, ...look, props: options })
  return h.box
    .style(root.box)
    .children(
      ...(options.items ?? []).map((label) => SectionTui(h, look, { surface: "muted", pad: "3", items: [label] })),
      ...(options.children ?? [])
    )
}

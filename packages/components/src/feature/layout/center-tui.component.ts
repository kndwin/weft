import type { OpenTui } from "@effect/ui-opentui"
import type * as Recipe from "@weft/design-system/recipe"
import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import { CenterTuiRecipe } from "./center.component.recipe.tui.ts"
import { SectionTuiRecipe } from "./section.component.recipe.tui.ts"
import { SectionTui } from "./section-tui.component.ts"

export const CenterTui = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  options: Recipe.Props<typeof CenterTuiRecipe> & {
    readonly items?: ReadonlyArray<string> | undefined
    readonly frame?: Recipe.Props<typeof SectionTuiRecipe>["surface"]
    readonly children?: ReadonlyArray<OpenTui.NoTextInput<Msg, unknown>> | undefined
  }
) => {
  const { root } = getTuiStyles({ recipe: CenterTuiRecipe, ...look, props: options })
  const center = h.box
    .style(root.box)
    .children(
      ...(options.items ?? []).map((label) => SectionTui(h, look, { surface: "card", pad: "4", items: [label] })),
      ...(options.children ?? [])
    )
  return Match.value(options.frame).pipe(
    Match.when(undefined, () => center),
    Match.orElse((surface) => {
      const frame = getTuiStyles({ recipe: SectionTuiRecipe, ...look, props: { surface, pad: "6" } }).root
      return h.box.style({ ...frame.box, alignSelf: "stretch" }).children(center)
    })
  )
}

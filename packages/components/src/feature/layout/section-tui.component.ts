import type { OpenTui } from "@effect/ui-opentui"
import type * as Recipe from "@weft/design-system/recipe"
import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { TextTui } from "../../platform/text/text-tui.component.ts"
import { SectionTuiRecipe } from "./section.component.recipe.tui.ts"

export const SectionTui = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  options: Recipe.Props<typeof SectionTuiRecipe> & {
    readonly title?: string | undefined
    readonly description?: string | undefined
    readonly items?: ReadonlyArray<string> | undefined
    readonly children?: ReadonlyArray<OpenTui.NoTextInput<Msg, unknown>> | undefined
  }
) => {
  const { root } = getTuiStyles({ recipe: SectionTuiRecipe, ...look, props: options })
  return h.box
    .style(root.box)
    .children(
      ...[options.title ?? []].flat().map((text) => TextTui(h, look, { weight: "semibold", children: text })),
      ...[options.description ?? []].flat().map((text) => TextTui(h, look, { tone: "muted", children: text })),
      ...(options.items ?? []).map((item) => TextTui(h, look, { children: item })),
      ...(options.children ?? [])
    )
}

import type { OpenTui } from "@effect/ui-opentui"
import type * as Recipe from "@weft/design-system/Recipe"
import { getTuiStyles } from "@weft/engine-tui/Styles"
import type { Look } from "@weft/engine-tui/StylesSchema"
import { LayoutFooterTuiRecipe, LayoutHeaderTuiRecipe } from "./layout.component.recipe.tui.ts"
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
  const heading = getTuiStyles({ recipe: LayoutHeaderTuiRecipe, ...look }).root.text
  const muted = getTuiStyles({ recipe: LayoutFooterTuiRecipe, ...look }).root.text
  return h.box
    .style(root.box)
    .children(
      ...[options.title ?? []].flat().map((text) => h.text.style(heading).children(text)),
      ...[options.description ?? []].flat().map((text) => h.text.style(muted).children(text)),
      ...(options.items ?? []).map((item) => h.text.style(root.text).children(item)),
      ...(options.children ?? [])
    )
}

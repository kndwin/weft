import type { OpenTui } from "@effect/ui-opentui"
import type * as Recipe from "@weft/design-system/recipe"
import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { getGridRows } from "./grid.pure.ts"
import type { GridItem } from "./grid.schema.ts"
import { GridTuiRecipe } from "./grid.component.recipe.tui.ts"
import { SectionTui } from "./section-tui.component.ts"

export const GridTui = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  options: Recipe.Props<typeof GridTuiRecipe> & {
    readonly items?: ReadonlyArray<GridItem> | undefined
    readonly children?: ReadonlyArray<OpenTui.NoTextInput<Msg, unknown>> | undefined
  }
) => {
  const { root } = getTuiStyles({ recipe: GridTuiRecipe, ...look, props: options })
  const rows = getGridRows({ items: options.items ?? [], columns: options.columns, auto: 3 })
  return h.box
    .style(root.box)
    .children(
      ...rows.map(({ cells, rest }) =>
        h.box
          .style({ flexDirection: "row", gap: root.box.gap ?? 0 })
          .children(
            ...cells.map((cell) =>
              h.box
                .style({ flexDirection: "column", flexGrow: cell.span, width: 0 })
                .children(SectionTui(h, look, { surface: "muted", pad: "3", items: [cell.label] }))
            ),
            ...rest.map(() => h.box.style({ flexGrow: 1, width: 0 }))
          )
      ),
      ...(options.children ?? [])
    )
}

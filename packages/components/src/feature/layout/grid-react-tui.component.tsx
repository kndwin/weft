import type * as Recipe from "@weft/design-system/recipe"
import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import type { ReactNode } from "react"
import { TuiBox } from "../../platform/opentui-react/opentui-react.component.tsx"
import { getGridRows } from "./grid.pure.ts"
import type { GridItem } from "./grid.schema.ts"
import { GridTuiRecipe } from "./grid.component.recipe.tui.ts"
import { SectionReactTui } from "./section-react-tui.component.tsx"

export const GridReactTui = ({
  look,
  ...options
}: Recipe.Props<typeof GridTuiRecipe> & {
  readonly look: Look
  readonly items?: ReadonlyArray<GridItem> | undefined
  readonly children?: ReactNode
}) => {
  const { root } = getTuiStyles({ recipe: GridTuiRecipe, ...look, props: options })
  const rows = getGridRows({ items: options.items ?? [], columns: options.columns, auto: 3 })
  return (
    <TuiBox style={root.box}>
      {rows.map(({ cells, rest }, row) => (
        <TuiBox key={row} style={{ flexDirection: "row", gap: root.box.gap ?? 0 }}>
          {cells.map((cell, index) => (
            <TuiBox key={`cell-${index}`} style={{ flexDirection: "column", flexGrow: cell.span, width: 0 }}>
              <SectionReactTui look={look} surface="muted" pad="3" items={[cell.label]} />
            </TuiBox>
          ))}
          {rest.map((_, index) => (
            <TuiBox key={`rest-${index}`} style={{ flexGrow: 1, width: 0 }} />
          ))}
        </TuiBox>
      ))}
      {options.children}
    </TuiBox>
  )
}

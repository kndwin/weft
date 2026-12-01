import type * as Recipe from "@weft/design-system/recipe"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import type { ReactNode } from "react"
import * as RN from "react-native"
import { GridNativeRecipe } from "./grid.component.recipe.native.ts"
import { getGridRows } from "./grid.pure.ts"
import type { GridItem } from "./grid.schema.ts"
import { SectionReactNative } from "./section-react-native.component.tsx"

export const GridReactNative = ({
  look,
  items,
  children,
  ...props
}: Recipe.Props<typeof GridNativeRecipe> & {
  readonly look: Look
  readonly items?: ReadonlyArray<GridItem> | undefined
  readonly children?: ReactNode
}) => {
  const { root } = getNativeStyles({ recipe: GridNativeRecipe, ...look, props })
  const rows = getGridRows({ items: items ?? [], columns: props.columns, auto: 2 })
  return (
    <RN.View style={root.view as RN.ViewStyle}>
      {rows.map(({ cells, rest }, row) => (
        <RN.View key={row} style={{ flexDirection: "row", columnGap: root.view["gap"] as number | undefined }}>
          {cells.map((cell, index) => (
            <RN.View key={index} style={{ flexGrow: cell.span, flexBasis: 0 }}>
              <SectionReactNative look={look} surface="muted" pad="3" items={[cell.label]} />
            </RN.View>
          ))}
          {rest.map((_, index) => (
            <RN.View key={`rest-${index}`} style={{ flexGrow: 1, flexBasis: 0 }} />
          ))}
        </RN.View>
      ))}
      {children}
    </RN.View>
  )
}

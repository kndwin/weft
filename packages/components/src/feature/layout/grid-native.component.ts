import type * as UiNative from "@effect/ui-native/Native"
import type * as Recipe from "@weft/design-system/recipe"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { getGridRows } from "./grid.pure.ts"
import type { GridItem } from "./grid.schema.ts"
import { GridNativeRecipe } from "./grid.component.recipe.native.ts"
import { SectionNative } from "./section-native.component.ts"

export const GridNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: Recipe.Props<typeof GridNativeRecipe> & {
    readonly items?: ReadonlyArray<GridItem> | undefined
    readonly children?: ReadonlyArray<UiNative.NoTextInput<Msg, unknown>> | undefined
  }
) => {
  const { root } = getNativeStyles({ recipe: GridNativeRecipe, ...look, props: options })
  const rows = getGridRows({ items: options.items ?? [], columns: options.columns, auto: 2 })
  return h.view
    .style(root.view as UiNative.ViewStyle)
    .children(
      ...rows.map(({ cells, rest }) =>
        h.view
          .style({ flexDirection: "row", columnGap: root.view["gap"] as number | undefined })
          .children(
            ...cells.map((cell) =>
              h.view
                .style({ flexGrow: cell.span, flexBasis: 0 })
                .children(SectionNative(h, look, { surface: "muted", pad: "3", items: [cell.label] }))
            ),
            ...rest.map(() => h.view.style({ flexGrow: 1, flexBasis: 0 }))
          )
      ),
      ...(options.children ?? [])
    )
}

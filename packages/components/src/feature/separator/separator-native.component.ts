import type * as UiNative from "@effect/ui-native/Native"
import type * as Recipe from "@weft/design-system/recipe"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import { SeparatorNativeRecipe } from "./separator.component.recipe.native.ts"

export const SeparatorNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: Recipe.Props<typeof SeparatorNativeRecipe> & {
    readonly items?: ReadonlyArray<string> | undefined
    readonly decorative?: boolean | undefined
  } = {}
) => {
  const { root } = getNativeStyles({ recipe: SeparatorNativeRecipe, ...look, props: options })
  const vertical = options.orientation === "vertical"
  const { minHeight: _minHeight, ...line } = root.view
  const rule = () =>
    h.view
      .attr(
        "role",
        Match.value(options.decorative).pipe(
          Match.when(true, () => "none"),
          Match.orElse(() => "separator")
        )
      )
      .style(line as UiNative.ViewStyle)
  const items = options.items ?? []
  return Match.value(items.length).pipe(
    Match.when(0, () => rule()),
    Match.orElse(() =>
      h.view
        .style({
          flexDirection: Match.value(vertical).pipe(
            Match.when(true, () => "row" as const),
            Match.orElse(() => "column" as const)
          ),
          alignItems: Match.value(vertical).pipe(
            Match.when(true, () => "stretch" as const),
            Match.orElse(() => "flex-start" as const)
          )
        })
        .children(
          ...items.flatMap((item, index) => [
            ...Match.value(index).pipe(
              Match.when(0, () => []),
              Match.orElse(() => [rule()])
            ),
            h.text.style(root.text as UiNative.TextStyle).children(item)
          ])
        )
    )
  )
}

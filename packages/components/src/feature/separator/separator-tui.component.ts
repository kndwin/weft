import type { OpenTui } from "@effect/ui-opentui"
import type * as Recipe from "@weft/design-system/recipe"
import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import { SeparatorTuiRecipe } from "./separator.component.recipe.tui.ts"

export const SeparatorTui = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  options: Recipe.Props<typeof SeparatorTuiRecipe> & { readonly items?: ReadonlyArray<string> | undefined } = {}
) => {
  const { root } = getTuiStyles({ recipe: SeparatorTuiRecipe, ...look, props: options })
  const { backgroundColor, width: _width, height: _height, minHeight: _minHeight, ...layout } = root.box
  const line = { fg: backgroundColor ?? "transparent" }
  const vertical = options.orientation === "vertical"
  const rule = Match.value(vertical).pipe(
    Match.when(true, () => h.text.style(line).children("│")),
    Match.orElse(() =>
      h.box.style({
        width: "100%",
        height: 1,
        border: ["top"],
        borderStyle: "single",
        borderColor: backgroundColor ?? "transparent"
      })
    )
  )
  const items = options.items ?? []
  return Match.value(items.length).pipe(
    Match.when(0, () => h.box.style(layout).children(rule)),
    Match.orElse(() =>
      h.box
        .style({
          flexDirection: Match.value(vertical).pipe(
            Match.when(true, () => "row" as const),
            Match.orElse(() => "column" as const)
          )
        })
        .children(
          ...items.flatMap((item, index) => [
            ...Match.value(index).pipe(
              Match.when(0, () => []),
              Match.orElse(() => [h.box.style(layout).children(rule)])
            ),
            h.text.style(root.text).children(item)
          ])
        )
    )
  )
}

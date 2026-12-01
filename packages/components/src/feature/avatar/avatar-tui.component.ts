import type { OpenTui } from "@effect/ui-opentui"
import type * as Recipe from "@weft/design-system/recipe"
import { getTuiStyles } from "@weft/engine-tui/styles"
import * as Tui from "@weft/engine-tui/tui"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Array, Match } from "effect"
import { HueSchema } from "../../platform/scale/scales.schema.ts"
import { AvatarTuiRecipe } from "./avatar.component.recipe.tui.ts"
import { getByName } from "./avatar.pure.ts"
import { mapNameToInitials } from "./avatar.pure.map.ts"

export const AvatarTui = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  options: Recipe.Props<typeof AvatarTuiRecipe> & { readonly name: string }
) => {
  const { root, fallback } = getTuiStyles({
    recipe: AvatarTuiRecipe,
    ...look,
    props: { ...options, hue: options.hue ?? getByName({ name: options.name, values: HueSchema.literals }) }
  })
  const size = Match.value(root.box.height).pipe(
    Match.when(Match.number, (n) => n),
    Match.orElse(() => 1)
  )
  const width = size * 2 + 2
  const { backgroundColor } = root.box
  const initials = h.text
    .style({ ...root.text, attributes: (root.text.attributes ?? 0) | (fallback.text.attributes ?? 0) })
    .children(mapNameToInitials({ name: options.name }))
  const fill = (rows: number, cells: number) =>
    h.box
      .style({
        backgroundColor,
        width: cells,
        height: rows,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center"
      })
      .children(initials)
  const edge = { fg: backgroundColor ?? "transparent" }
  const column = { flexDirection: "column" as const, flexShrink: 0, alignItems: "center" as const }
  return Match.value(root.half).pipe(
    Match.when(true, () => {
      const rows = Math.max(1, size - 1)
      const cap = (glyph: string) => h.text.style(edge).children(Array.makeBy(rows, () => glyph).join("\n"))
      const body = h.box.style({ flexDirection: "row" }).children(cap("▐"), fill(rows, width - 2), cap("▌"))
      return Match.value(size > 1).pipe(
        Match.when(true, () =>
          h.box
            .style(column)
            .children(
              h.text.style(edge).children(Tui.HalfBlock.top.repeat(width - 2)),
              body,
              h.text.style(edge).children(Tui.HalfBlock.bottom.repeat(width - 2))
            )
        ),
        Match.orElse(() => h.box.style(column).children(body))
      )
    }),
    Match.orElse(() => h.box.style(column).children(fill(size, width)))
  )
}

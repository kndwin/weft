import type * as Recipe from "@weft/design-system/recipe"
import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import * as Tui from "@weft/engine-tui/tui"
import { Array, Match } from "effect"
import { TuiBox, TuiText } from "../../platform/opentui-react/opentui-react.component.tsx"
import { HueSchema } from "../../platform/scale/scales.schema.ts"
import { AvatarTuiRecipe } from "./avatar.component.recipe.tui.ts"
import { getByName } from "./avatar.pure.ts"
import { mapNameToInitials } from "./avatar.pure.map.ts"

export const AvatarReactTui = ({
  look,
  ...options
}: Recipe.Props<typeof AvatarTuiRecipe> & { readonly look: Look; readonly name: string }) => {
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
  const initials = (
    <TuiText style={{ ...root.text, attributes: (root.text.attributes ?? 0) | (fallback.text.attributes ?? 0) }}>
      {mapNameToInitials({ name: options.name })}
    </TuiText>
  )
  const fill = (rows: number, cells: number) => (
    <TuiBox
      style={{
        backgroundColor,
        width: cells,
        height: rows,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center"
      }}
    >
      {initials}
    </TuiBox>
  )
  const edge = { fg: backgroundColor ?? "transparent" }
  const column = { flexDirection: "column" as const, flexShrink: 0, alignItems: "center" as const }
  return Match.value(root.half).pipe(
    Match.when(true, () => {
      const rows = Math.max(1, size - 1)
      const cap = (glyph: string) => <TuiText style={edge}>{Array.makeBy(rows, () => glyph).join("\n")}</TuiText>
      const body = (
        <TuiBox style={{ flexDirection: "row" }}>
          {cap("▐")}
          {fill(rows, width - 2)}
          {cap("▌")}
        </TuiBox>
      )
      return Match.value(size > 1).pipe(
        Match.when(true, () => (
          <TuiBox style={column}>
            <TuiText style={edge}>{Tui.HalfBlock.top.repeat(width - 2)}</TuiText>
            {body}
            <TuiText style={edge}>{Tui.HalfBlock.bottom.repeat(width - 2)}</TuiText>
          </TuiBox>
        )),
        Match.orElse(() => <TuiBox style={column}>{body}</TuiBox>)
      )
    }),
    Match.orElse(() => <TuiBox style={column}>{fill(size, width)}</TuiBox>)
  )
}

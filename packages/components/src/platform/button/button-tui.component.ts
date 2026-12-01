import type { OpenTui } from "@effect/ui-opentui"
import type * as Recipe from "@weft/design-system/recipe"
import { getTuiStyles } from "@weft/engine-tui/styles"
import * as Tui from "@weft/engine-tui/tui"
import { Match } from "effect"
import type { Look } from "@weft/engine-tui/styles-schema"
import { ButtonTuiRecipe } from "./button.component.recipe.tui.ts"

export type ButtonTuiOptions = Recipe.Props<typeof ButtonTuiRecipe> & {
  readonly label: string
  readonly focused?: boolean
  readonly disabled?: boolean
  readonly pressed?: boolean
}

export const ButtonTui = <Msg>(h: OpenTui.H<Msg>, look: Look, options: ButtonTuiOptions) => {
  const { root } = getTuiStyles({
    recipe: ButtonTuiRecipe,
    ...look,
    props: options,
    states: {
      focusVisible: options.focused === true,
      disabled: options.disabled === true,
      pressed: options.pressed === true
    }
  })
  const { backgroundColor, paddingTop, paddingRight, paddingBottom, paddingLeft, ...borderOnly } = root.box
  const fill = h.box
    .style({ backgroundColor, paddingTop, paddingRight, paddingBottom, paddingLeft, flexGrow: 1, alignItems: "center" })
    .children(h.text.style(root.text).children(options.label))
  return Match.value(root.half).pipe(
    Match.when(true, () => {
      const { border: _border, borderColor: _color, ...layout } = borderOnly
      const edge = { fg: backgroundColor ?? "transparent", wrapMode: "none" as const }
      const align = Match.value(layout.width).pipe(
        Match.when(Match.string, () => "stretch" as const),
        Match.orElse(() => "center" as const)
      )
      const width = Match.value(layout.width).pipe(
        Match.when(Match.number, (cells) => cells),
        Match.when(Match.string, () => 512),
        Match.orElse(() => options.label.length + (paddingLeft ?? 0) + (paddingRight ?? 0))
      )
      return h.box
        .style({ ...layout, flexDirection: "column", alignItems: align, gap: 0, overflow: "hidden" })
        .children(
          h.text.style(edge).children(Tui.HalfBlock.top.repeat(width)),
          fill,
          h.text.style(edge).children(Tui.HalfBlock.bottom.repeat(width))
        )
    }),
    Match.orElse(() => h.box.style(borderOnly).children(fill))
  )
}

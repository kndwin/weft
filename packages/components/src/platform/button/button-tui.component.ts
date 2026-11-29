import type { OpenTui } from "@effect/ui-opentui"
import type * as Recipe from "@weft/design-system/Recipe"
import { getTuiStyles } from "@weft/engine-tui/Styles"
import * as Tui from "@weft/engine-tui/Tui"
import { Match } from "effect"
import type { Look } from "@weft/engine-tui/StylesSchema"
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
    .style({ backgroundColor, paddingTop, paddingRight, paddingBottom, paddingLeft, flexGrow: 1 })
    .children(h.text.style(root.text).children(options.label))
  return Match.value(root.box.borderStyle).pipe(
    Match.when(Tui.Border.Half, () => {
      const { border: _border, borderStyle: _style, borderColor: _color, ...layout } = borderOnly
      const edge = { fg: backgroundColor ?? "transparent" }
      const width = options.label.length + (paddingLeft ?? 0) + (paddingRight ?? 0)
      return h.box
        .style({ ...layout, flexDirection: "column", gap: 0 })
        .children(
          h.text.style(edge).children(Tui.HalfBlock.top.repeat(width)),
          fill,
          h.text.style(edge).children(Tui.HalfBlock.bottom.repeat(width))
        )
    }),
    Match.orElse((borderStyle) => h.box.style({ ...borderOnly, borderStyle }).children(fill))
  )
}

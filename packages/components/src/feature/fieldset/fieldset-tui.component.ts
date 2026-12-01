import type { OpenTui } from "@effect/ui-opentui"
import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { FieldsetTuiRecipe } from "./fieldset.component.recipe.tui.ts"

export const FieldsetTui = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  options: {
    readonly legend: string
    readonly children: ReadonlyArray<OpenTui.NoTextInput<Msg, unknown>>
    readonly disabled?: boolean | undefined
  }
) => {
  const { root, legend } = getTuiStyles({
    recipe: FieldsetTuiRecipe,
    ...look,
    states: { disabled: options.disabled === true }
  })
  return h.box.style({ ...root.box, flexDirection: "column" }).children(
    h.box.style({ marginTop: -1, alignSelf: "flex-start", flexDirection: "row" }).children(
      h.text
        .style({
          ...legend.text,
          attributes: (legend.text.attributes ?? 0) | (root.text.attributes ?? 0),
          bg: root.box.backgroundColor ?? "transparent"
        })
        .children(` ${options.legend} `)
    ),
    ...options.children
  )
}

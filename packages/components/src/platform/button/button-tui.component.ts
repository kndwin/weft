import type { OpenTui } from "@effect/ui-opentui"
import type * as Recipe from "@weft/design-system/Recipe"
import { getTuiStyles } from "@weft/engine-tui/Styles"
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
  return h.box
    .style(borderOnly)
    .children(
      h.box
        .style({ backgroundColor, paddingTop, paddingRight, paddingBottom, paddingLeft, flexGrow: 1 })
        .children(h.text.style(root.text).children(options.label))
    )
}

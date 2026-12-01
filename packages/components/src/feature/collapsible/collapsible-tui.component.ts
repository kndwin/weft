import type { OpenTui } from "@effect/ui-opentui"
import type * as Recipe from "@weft/design-system/recipe"
import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import { CollapsibleTuiRecipe } from "./collapsible.component.recipe.tui.ts"

export const CollapsibleTui = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  options: Recipe.Props<typeof CollapsibleTuiRecipe> & {
    readonly open: boolean
    readonly trigger: string
    readonly content?: string | undefined
    readonly children?: ReadonlyArray<OpenTui.NoTextInput<Msg, unknown>> | undefined
    readonly disabled?: boolean | undefined
    readonly focused?: boolean | undefined
  }
) => {
  const { root, trigger, icon, panel } = getTuiStyles({
    recipe: CollapsibleTuiRecipe,
    ...look,
    props: options,
    states: { open: options.open, disabled: options.disabled === true, focusVisible: options.focused === true }
  })
  return h.box.style({ ...root.box, flexDirection: "column" }).children(
    h.box.style({ ...trigger.box, flexDirection: "row" }).children(
      h.text.style(icon.text).children(
        Match.value(options.open).pipe(
          Match.when(true, () => "▾"),
          Match.orElse(() => "▸")
        )
      ),
      h.text.style(trigger.text).children(options.trigger)
    ),
    ...Match.value(options.open).pipe(
      Match.when(true, () => [
        h.box
          .style(panel.box)
          .children(
            ...[options.content ?? []].flat().map((text) => h.text.style(panel.text).children(text)),
            ...(options.children ?? [])
          )
      ]),
      Match.orElse(() => [])
    )
  )
}

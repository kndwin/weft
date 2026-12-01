import type { OpenTui } from "@effect/ui-opentui"
import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import { SwitchTuiRecipe } from "./switch.component.recipe.tui.ts"

export const SwitchTui = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  options: {
    readonly checked: boolean
    readonly label?: string | undefined
    readonly disabled?: boolean | undefined
    readonly focused?: boolean | undefined
  }
) => {
  const { root, track, thumb } = getTuiStyles({
    recipe: SwitchTuiRecipe,
    ...look,
    states: {
      checked: options.checked,
      disabled: options.disabled === true,
      focusVisible: options.focused === true
    }
  })
  return h.box.style({ ...root.box, flexDirection: "row", alignItems: "flex-start" }).children(
    h.box
      .style({
        ...track.box,
        flexDirection: "row",
        flexShrink: 0,
        justifyContent: Match.value(options.checked).pipe(
          Match.when(true, () => "flex-end" as const),
          Match.orElse(() => "flex-start" as const)
        )
      })
      .children(h.text.style({ ...thumb.text, fg: thumb.box.backgroundColor }).children("●")),
    h.text.style({ ...root.text, flexShrink: 1 }).children(options.label ?? "")
  )
}

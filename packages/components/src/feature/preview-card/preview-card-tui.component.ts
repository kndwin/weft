import type { OpenTui } from "@effect/ui-opentui"
import { getTuiStyles } from "@weft/engine-tui/Styles"
import type { Look } from "@weft/engine-tui/StylesSchema"
import * as Tui from "@weft/engine-tui/Tui"
import { Match } from "effect"
import { PreviewCardTuiRecipe } from "./preview-card.component.recipe.tui.ts"

export const PreviewCardTui = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  options: {
    readonly trigger: string
    readonly title: string
    readonly description?: string | undefined
    readonly before?: string | undefined
    readonly after?: string | undefined
  }
) => {
  const { trigger, positioner, popup } = getTuiStyles({ recipe: PreviewCardTuiRecipe, ...look })
  return h.box.style({ flexDirection: "column", alignItems: "flex-start" }).children(
    h.box
      .style({ flexDirection: "row" })
      .children(
        h.text.children(options.before ?? ""),
        h.text.style(trigger.text).children(options.trigger),
        h.text.children(options.after ?? "")
      ),
    h.box.style({ ...positioner.box, flexDirection: "column" }).children(
      h.box.style({ ...popup.box, flexDirection: "column" }).children(
        h.text.style({ ...popup.text, attributes: Tui.attributeBits.bold }).children(options.title),
        ...Match.value(options.description).pipe(
          Match.when(undefined, () => []),
          Match.orElse((text) => [h.text.style({ ...popup.text, attributes: Tui.attributeBits.dim }).children(text)])
        )
      )
    )
  )
}

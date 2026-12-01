import type { OpenTui } from "@effect/ui-opentui"
import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import * as Tui from "@weft/engine-tui/tui"
import { Match } from "effect"
import { ButtonTui } from "../../platform/button/button-tui.component.ts"
import { TooltipTuiRecipe } from "./tooltip.component.recipe.tui.ts"

export const TooltipTui = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  options: {
    readonly trigger: string
    readonly content: string
    readonly open?: boolean | undefined
  }
) => {
  const { popup } = getTuiStyles({ recipe: TooltipTuiRecipe, ...look, states: { open: options.open !== false } })
  const { backgroundColor, paddingLeft, paddingRight } = popup.box
  const width = options.content.length + (paddingLeft ?? 0) + (paddingRight ?? 0)
  const edge = { fg: backgroundColor ?? "transparent" }
  const bubble = Match.value(popup.half).pipe(
    Match.when(true, () =>
      h.box
        .style({ flexDirection: "column" })
        .children(
          h.text.style(edge).children(Tui.HalfBlock.top.repeat(width)),
          h.box
            .style({ backgroundColor, paddingLeft, paddingRight })
            .children(h.text.style(popup.text).children(options.content)),
          h.text.style(edge).children(Tui.HalfBlock.bottom.repeat(width))
        )
    ),
    Match.orElse(() => h.box.style(popup.box).children(h.text.style(popup.text).children(options.content)))
  )
  return h.box.style({ flexDirection: "column", alignItems: "center" }).children(
    ButtonTui(h, look, { label: options.trigger, tone: "ghost", focused: options.open !== false }),
    ...Match.value(options.open !== false).pipe(
      Match.when(true, () => [bubble]),
      Match.orElse(() => [])
    )
  )
}

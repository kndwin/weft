import type { OpenTui } from "@effect/ui-opentui"
import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import { ButtonTui } from "../../platform/button/button-tui.component.ts"
import { ToolbarTuiRecipe } from "./toolbar.component.recipe.tui.ts"

export const ToolbarTui = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  options: {
    readonly items: ReadonlyArray<
      | {
          readonly value: string
          readonly label: string
          readonly glyph?: string | undefined
          readonly pressed?: boolean | undefined
          readonly disabled?: boolean | undefined
          readonly focused?: boolean | undefined
        }
      | "separator"
    >
  }
) => {
  const { root, separator } = getTuiStyles({ recipe: ToolbarTuiRecipe, ...look })
  const rule = h.text.style({ fg: separator.box.backgroundColor ?? "" }).children("│")
  return h.box.style({ ...root.box, flexDirection: "row" }).children(
    ...options.items.map((entry) =>
      Match.value(entry).pipe(
        Match.when("separator", () =>
          h.box
            .style({
              flexDirection: "column",
              marginLeft: separator.box.marginLeft ?? 0,
              marginRight: separator.box.marginRight ?? 0
            })
            .children(rule, rule, rule)
        ),
        Match.orElse((item) =>
          ButtonTui(h, look, {
            tone: "ghost",
            size: "1",
            label: item.glyph ?? item.label,
            pressed: item.pressed === true,
            disabled: item.disabled === true,
            focused: item.focused === true
          })
        )
      )
    )
  )
}

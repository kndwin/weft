import type { OpenTui } from "@effect/ui-opentui"
import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import { TabsTuiRecipe } from "./tabs.component.recipe.tui.ts"

export const TabsTui = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  options: {
    readonly value: string
    readonly tabs: ReadonlyArray<{
      readonly value: string
      readonly label: string
      readonly disabled?: boolean | undefined
      readonly content?: string | undefined
    }>
    readonly focused?: string | undefined
  }
) => {
  const { root, list, indicator, panel } = getTuiStyles({ recipe: TabsTuiRecipe, ...look })
  const { borderColor, ...listBox } = list.box
  const rule = { fg: borderColor ?? "" }
  const tabs = options.tabs.map((item) => {
    const active = item.value === options.value
    const { tab } = getTuiStyles({
      recipe: TabsTuiRecipe,
      ...look,
      states: {
        active,
        disabled: item.disabled === true,
        focusVisible: item.value === options.focused
      }
    })
    const width = item.label.length + (tab.box.paddingLeft ?? 0) + (tab.box.paddingRight ?? 0)
    return {
      head: h.box.style({ ...tab.box, flexDirection: "row" }).children(h.text.style(tab.text).children(item.label)),
      line: Match.value(active).pipe(
        Match.when(true, () => h.text.style({ fg: indicator.box.backgroundColor ?? "" }).children("━".repeat(width))),
        Match.orElse(() => h.text.style(rule).children("─".repeat(width)))
      )
    }
  })
  const content = options.tabs.find((item) => item.value === options.value)?.content ?? ""
  return h.box
    .style({ ...root.box, flexDirection: "column" })
    .children(
      h.box
        .style({ flexDirection: "column" })
        .children(
          h.box.style({ ...listBox, flexDirection: "row" }).children(...tabs.map(({ head }) => head)),
          h.box
            .style({ flexDirection: "row" })
            .children(...tabs.map(({ line }) => line), h.text.style(rule).children("─".repeat(8)))
        ),
      h.text.style(panel.text).children(content)
    )
}

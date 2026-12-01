import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import { TuiBox, TuiText } from "../../platform/opentui-react/opentui-react.component.tsx"
import { TabsTuiRecipe } from "./tabs.component.recipe.tui.ts"

export const TabsReactTui = ({
  look,
  ...options
}: {
  readonly look: Look
  readonly value: string
  readonly tabs: ReadonlyArray<{
    readonly value: string
    readonly label: string
    readonly disabled?: boolean | undefined
    readonly content?: string | undefined
  }>
  readonly focused?: string | undefined
}) => {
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
      head: (
        <TuiBox key={item.value} style={{ ...tab.box, flexDirection: "row" }}>
          <TuiText style={tab.text}>{item.label}</TuiText>
        </TuiBox>
      ),
      line: Match.value(active).pipe(
        Match.when(true, () => (
          <TuiText key={item.value} style={{ fg: indicator.box.backgroundColor ?? "" }}>
            {"━".repeat(width)}
          </TuiText>
        )),
        Match.orElse(() => (
          <TuiText key={item.value} style={rule}>
            {"─".repeat(width)}
          </TuiText>
        ))
      )
    }
  })
  const content = options.tabs.find((item) => item.value === options.value)?.content ?? ""
  return (
    <TuiBox style={{ ...root.box, flexDirection: "column" }}>
      <TuiBox style={{ flexDirection: "column" }}>
        <TuiBox style={{ ...listBox, flexDirection: "row" }}>{tabs.map(({ head }) => head)}</TuiBox>
        <TuiBox style={{ flexDirection: "row" }}>
          {tabs.map(({ line }) => line)}
          <TuiText style={rule}>{"─".repeat(8)}</TuiText>
        </TuiBox>
      </TuiBox>
      <TuiText style={panel.text}>{content}</TuiText>
    </TuiBox>
  )
}

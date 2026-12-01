import { Tabs as BaseTabs } from "@base-ui/react/tabs"
import * as ReactStyle from "@weft/engine-html-css/react-style"
import type { ReactNode } from "react"
import { TabsWebRecipe } from "./tabs.component.recipe.web.ts"

const Root = ReactStyle.make(TabsWebRecipe)(BaseTabs.Root)
const List = ReactStyle.make(TabsWebRecipe, { slot: "list" })(BaseTabs.List)
const Tab = ReactStyle.make(TabsWebRecipe, { slot: "tab" })(BaseTabs.Tab)
const Indicator = ReactStyle.make(TabsWebRecipe, { slot: "indicator" })(BaseTabs.Indicator)
const Panel = ReactStyle.make(TabsWebRecipe, { slot: "panel" })(BaseTabs.Panel)

export const TabsReact = ({
  tabs,
  label,
  ...root
}: Omit<ReactStyle.PropsOf<typeof Root>, "render" | "children" | "as"> & {
  readonly tabs: ReadonlyArray<{
    readonly value: string
    readonly label: ReactNode
    readonly disabled?: boolean | undefined
    readonly content: ReactNode
  }>
  readonly label?: string | undefined
}) => (
  <Root {...root}>
    <List aria-label={label} activateOnFocus>
      {tabs.map((tab) => (
        <Tab key={tab.value} value={tab.value} disabled={tab.disabled}>
          {tab.label}
        </Tab>
      ))}
      <Indicator />
    </List>
    {tabs.map((tab) => (
      <Panel key={tab.value} value={tab.value}>
        {tab.content}
      </Panel>
    ))}
  </Root>
)

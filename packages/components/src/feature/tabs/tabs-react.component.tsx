import { Tabs as BaseTabs } from "@base-ui/react/tabs"
import { composeClassName, getRecipeClasses } from "@weft/engine-html-css/Classes"
import type { ReactNode } from "react"
import { TabsWebRecipe } from "./tabs.component.recipe.web.ts"

export const TabsReact = ({
  tabs,
  label,
  className,
  ...root
}: Omit<BaseTabs.Root.Props, "className" | "render" | "children"> & {
  readonly tabs: ReadonlyArray<{
    readonly value: string
    readonly label: ReactNode
    readonly disabled?: boolean | undefined
    readonly content: ReactNode
  }>
  readonly label?: string | undefined
  readonly className?: string | undefined
}) => {
  const classes = getRecipeClasses({ recipe: TabsWebRecipe, props: {} })
  return (
    <BaseTabs.Root {...root} className={composeClassName({ parts: [classes.root, className] })}>
      <BaseTabs.List className={classes.list} aria-label={label} activateOnFocus>
        {tabs.map((tab) => (
          <BaseTabs.Tab key={tab.value} value={tab.value} disabled={tab.disabled} className={classes.tab}>
            {tab.label}
          </BaseTabs.Tab>
        ))}
        <BaseTabs.Indicator className={classes.indicator} />
      </BaseTabs.List>
      {tabs.map((tab) => (
        <BaseTabs.Panel key={tab.value} value={tab.value} className={classes.panel}>
          {tab.content}
        </BaseTabs.Panel>
      ))}
    </BaseTabs.Root>
  )
}

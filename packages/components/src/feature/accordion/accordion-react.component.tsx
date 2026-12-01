import { Accordion as BaseAccordion } from "@base-ui/react/accordion"
import * as ReactStyle from "@weft/engine-html-css/react-style"
import { Match } from "effect"
import type { ReactNode } from "react"
import { AccordionWebRecipe } from "./accordion.component.recipe.web.ts"

const Root = ReactStyle.make(AccordionWebRecipe)(BaseAccordion.Root<string>)
const Item = ReactStyle.make(AccordionWebRecipe, { slot: "item" })(BaseAccordion.Item)
const Header = ReactStyle.make(AccordionWebRecipe, { slot: "header" })(BaseAccordion.Header)
const Trigger = ReactStyle.make(AccordionWebRecipe, { slot: "trigger" })(BaseAccordion.Trigger)
const Icon = ReactStyle.make(AccordionWebRecipe, { slot: "icon" })("span")
const Panel = ReactStyle.make(AccordionWebRecipe, { slot: "panel" })(BaseAccordion.Panel)
const Content = ReactStyle.make(AccordionWebRecipe, { slot: "content" })("div")

export const AccordionReact = ({
  items,
  ...root
}: Omit<BaseAccordion.Root.Props<string>, "className" | "render" | "children"> & {
  readonly items: ReadonlyArray<{
    readonly value: string
    readonly title: ReactNode
    readonly disabled?: boolean | undefined
    readonly content: ReactNode
  }>
}) => (
  <Root {...root}>
    {items.map((item) => (
      <Item key={item.value} value={item.value} disabled={item.disabled === true}>
        <Header>
          <Trigger
            render={(props, state) => (
              <button type="button" {...props}>
                {item.title}
                <Icon aria-hidden="true">
                  {Match.value(state.open).pipe(
                    Match.when(true, () => "−"),
                    Match.orElse(() => "+")
                  )}
                </Icon>
              </button>
            )}
          />
        </Header>
        <Panel>
          <Content>{item.content}</Content>
        </Panel>
      </Item>
    ))}
  </Root>
)

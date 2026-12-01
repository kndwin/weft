import { Accordion as BaseAccordion } from "@base-ui/react/accordion"
import { composeClassName, getRecipeClasses } from "@weft/engine-html-css/Classes"
import { Match } from "effect"
import type { ReactNode } from "react"
import { AccordionWebRecipe } from "./accordion.component.recipe.web.ts"

export const AccordionReact = ({
  items,
  className,
  ...root
}: Omit<BaseAccordion.Root.Props<string>, "className" | "render" | "children"> & {
  readonly items: ReadonlyArray<{
    readonly value: string
    readonly title: ReactNode
    readonly disabled?: boolean | undefined
    readonly content: ReactNode
  }>
  readonly className?: string | undefined
}) => {
  const classes = getRecipeClasses({ recipe: AccordionWebRecipe, props: {} })
  return (
    <BaseAccordion.Root {...root} className={composeClassName({ parts: [classes.root, className] })}>
      {items.map((item) => (
        <BaseAccordion.Item
          key={item.value}
          value={item.value}
          disabled={item.disabled === true}
          className={classes.item}
        >
          <BaseAccordion.Header className={classes.header}>
            <BaseAccordion.Trigger
              className={classes.trigger}
              render={(props, state) => (
                <button type="button" {...props}>
                  {item.title}
                  <span className={classes.icon} aria-hidden="true">
                    {Match.value(state.open).pipe(
                      Match.when(true, () => "−"),
                      Match.orElse(() => "+")
                    )}
                  </span>
                </button>
              )}
            />
          </BaseAccordion.Header>
          <BaseAccordion.Panel className={classes.panel}>
            <div className={classes.content}>{item.content}</div>
          </BaseAccordion.Panel>
        </BaseAccordion.Item>
      ))}
    </BaseAccordion.Root>
  )
}

import { Collapsible as BaseCollapsible } from "@base-ui/react/collapsible"
import type * as Recipe from "@weft/design-system/Recipe"
import { composeClassName, getRecipeClasses } from "@weft/engine-html-css/Classes"
import { Match } from "effect"
import type { ReactNode } from "react"
import { CollapsibleWebRecipe } from "./collapsible.component.recipe.web.ts"

export const CollapsibleReact = ({
  trigger,
  children,
  fill,
  className,
  ...root
}: Omit<BaseCollapsible.Root.Props, "className" | "render" | "children"> &
  Recipe.Props<typeof CollapsibleWebRecipe> & {
    readonly trigger: ReactNode
    readonly children?: ReactNode
    readonly className?: string | undefined
  }) => {
  const classes = getRecipeClasses({ recipe: CollapsibleWebRecipe, props: { fill } })
  return (
    <BaseCollapsible.Root {...root} className={composeClassName({ parts: [classes.root, className] })}>
      <BaseCollapsible.Trigger
        className={classes.trigger}
        render={(props, state) => (
          <button type="button" {...props}>
            {trigger}
            <span className={classes.icon} aria-hidden="true">
              {Match.value(state.open).pipe(
                Match.when(true, () => "−"),
                Match.orElse(() => "+")
              )}
            </span>
          </button>
        )}
      />
      <BaseCollapsible.Panel className={classes.panel}>
        <div>{children}</div>
      </BaseCollapsible.Panel>
    </BaseCollapsible.Root>
  )
}

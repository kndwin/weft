import { Collapsible as BaseCollapsible } from "@base-ui/react/collapsible"
import * as ReactStyle from "@weft/engine-html-css/react-style"
import { Match } from "effect"
import type { ReactNode } from "react"
import { CollapsibleWebRecipe } from "./collapsible.component.recipe.web.ts"

const Root = ReactStyle.make(CollapsibleWebRecipe)(BaseCollapsible.Root)
const Trigger = ReactStyle.make(CollapsibleWebRecipe, { slot: "trigger" })(BaseCollapsible.Trigger)
const Icon = ReactStyle.make(CollapsibleWebRecipe, { slot: "icon" })("span")
const Panel = ReactStyle.make(CollapsibleWebRecipe, { slot: "panel" })(BaseCollapsible.Panel)

export const CollapsibleReact = ({
  trigger,
  children,
  fill,
  ...root
}: Omit<ReactStyle.PropsOf<typeof Root>, "render" | "children" | "as"> & {
  readonly trigger: ReactNode
  readonly children?: ReactNode
}) => (
  <Root {...root} fill={fill}>
    <Trigger
      fill={fill}
      render={(props, state) => (
        <button type="button" {...props}>
          {trigger}
          <Icon fill={fill} aria-hidden="true">
            {Match.value(state.open).pipe(
              Match.when(true, () => "−"),
              Match.orElse(() => "+")
            )}
          </Icon>
        </button>
      )}
    />
    <Panel fill={fill}>
      <div>{children}</div>
    </Panel>
  </Root>
)

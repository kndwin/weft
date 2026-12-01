import { Toggle as BaseToggle } from "@base-ui/react/toggle"
import { ToggleGroup as BaseToggleGroup } from "@base-ui/react/toggle-group"
import type * as Recipe from "@weft/design-system/recipe"
import * as ReactStyle from "@weft/engine-html-css/react-style"
import type { ReactNode } from "react"
import { ToggleWebRecipe } from "./toggle.component.recipe.web.ts"
import { ToggleGroupWebRecipe } from "./toggle-group.component.recipe.web.ts"

const Root = ReactStyle.make(ToggleGroupWebRecipe)(BaseToggleGroup)
const Item = ReactStyle.make(ToggleWebRecipe)(BaseToggle)

export const ToggleGroupReact = ({
  label,
  items,
  size,
  ...root
}: Omit<BaseToggleGroup.Props, "className" | "render" | "children"> &
  Recipe.Props<typeof ToggleWebRecipe> & {
    readonly label: string
    readonly items: ReadonlyArray<{
      readonly value: string
      readonly label: ReactNode
      readonly disabled?: boolean | undefined
    }>
  }) => (
  <Root {...root} aria-label={label}>
    {items.map((entry) => (
      <Item key={entry.value} value={entry.value} disabled={entry.disabled} size={size}>
        {entry.label}
      </Item>
    ))}
  </Root>
)

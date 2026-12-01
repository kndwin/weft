import { Radio as BaseRadio } from "@base-ui/react/radio"
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group"
import type * as Recipe from "@weft/design-system/recipe"
import * as ReactStyle from "@weft/engine-html-css/react-style"
import type { ReactNode } from "react"
import { RadioGroupWebRecipe } from "./radio-group.component.recipe.web.ts"

const Root = ReactStyle.make(RadioGroupWebRecipe)(BaseRadioGroup<string | null>)
const Item = ReactStyle.make(RadioGroupWebRecipe, { slot: "item" })("label")
const Radio = ReactStyle.make(RadioGroupWebRecipe, { slot: "radio" })(BaseRadio.Root)
const Indicator = ReactStyle.make(RadioGroupWebRecipe, { slot: "indicator" })(BaseRadio.Indicator)

export const RadioGroupReact = ({
  label,
  items,
  orientation,
  ...root
}: Omit<BaseRadioGroup.Props<string | null>, "className" | "render" | "children"> &
  Recipe.Props<typeof RadioGroupWebRecipe> & {
    readonly label: string
    readonly items: ReadonlyArray<{
      readonly value: string
      readonly label: ReactNode
      readonly disabled?: boolean | undefined
    }>
  }) => (
  <Root {...root} orientation={orientation} aria-label={label}>
    {items.map((item) => (
      <Item key={item.value} orientation={orientation}>
        <Radio value={item.value} disabled={item.disabled} orientation={orientation}>
          <Indicator orientation={orientation} />
        </Radio>
        {item.label}
      </Item>
    ))}
  </Root>
)

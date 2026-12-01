import { Field as BaseField } from "@base-ui/react/field"
import { NumberField as BaseNumberField } from "@base-ui/react/number-field"
import * as ReactStyle from "@weft/engine-html-css/react-style"
import type { ReactNode } from "react"
import { NumberFieldWebRecipe } from "./number-field.component.recipe.web.ts"

const Root = ReactStyle.make(NumberFieldWebRecipe)(BaseField.Root)
const Label = ReactStyle.make(NumberFieldWebRecipe, { slot: "label" })(BaseField.Label)
const Group = ReactStyle.make(NumberFieldWebRecipe, { slot: "group" })(BaseNumberField.Group)
const Decrement = ReactStyle.make(NumberFieldWebRecipe, { slot: "step" })(BaseNumberField.Decrement)
const Input = ReactStyle.make(NumberFieldWebRecipe, { slot: "input" })(BaseNumberField.Input)
const Increment = ReactStyle.make(NumberFieldWebRecipe, { slot: "step" })(BaseNumberField.Increment)

export const NumberFieldReact = ({
  label,
  disabled,
  ...root
}: Omit<BaseNumberField.Root.Props, "className" | "render" | "children"> & { readonly label: ReactNode }) => (
  <Root disabled={disabled} render={<BaseNumberField.Root {...root} disabled={disabled} />}>
    <BaseNumberField.ScrubArea>
      <Label>{label}</Label>
    </BaseNumberField.ScrubArea>
    <Group>
      <Decrement aria-label="Decrease">−</Decrement>
      <Input />
      <Increment aria-label="Increase">+</Increment>
    </Group>
  </Root>
)

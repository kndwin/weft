import { Field as BaseField } from "@base-ui/react/field"
import { NumberField as BaseNumberField } from "@base-ui/react/number-field"
import { getRecipeClasses } from "@weft/engine-html-css/Classes"
import type { ReactNode } from "react"
import { NumberFieldWebRecipe } from "./number-field.component.recipe.web.ts"

export const NumberFieldReact = ({
  label,
  disabled,
  ...root
}: Omit<BaseNumberField.Root.Props, "className" | "render" | "children"> & { readonly label: ReactNode }) => {
  const classes = getRecipeClasses({ recipe: NumberFieldWebRecipe, props: {} })
  return (
    <BaseField.Root
      disabled={disabled}
      className={classes.root}
      render={<BaseNumberField.Root {...root} disabled={disabled} />}
    >
      <BaseNumberField.ScrubArea>
        <BaseField.Label className={classes.label}>{label}</BaseField.Label>
      </BaseNumberField.ScrubArea>
      <BaseNumberField.Group className={classes.group}>
        <BaseNumberField.Decrement className={classes.step} aria-label="Decrease">
          −
        </BaseNumberField.Decrement>
        <BaseNumberField.Input className={classes.input} />
        <BaseNumberField.Increment className={classes.step} aria-label="Increase">
          +
        </BaseNumberField.Increment>
      </BaseNumberField.Group>
    </BaseField.Root>
  )
}

import { OTPField as BaseOtpField } from "@base-ui/react/otp-field"
import { getRecipeClasses } from "@weft/engine-html-css/Classes"
import { Array } from "effect"
import { useId } from "react"
import { OtpFieldWebRecipe } from "./otp-field.component.recipe.web.ts"

export const OtpFieldReact = ({
  label,
  length = 6,
  ...root
}: Omit<BaseOtpField.Root.Props, "className" | "render" | "children" | "length"> & {
  readonly label: string
  readonly length?: number | undefined
}) => {
  const classes = getRecipeClasses({ recipe: OtpFieldWebRecipe, props: {} })
  const id = useId()
  const slots = Array.makeBy(length, (index) => index)
  return (
    <BaseOtpField.Root {...root} length={length} aria-label={label} className={classes.root}>
      {slots.map((index) => (
        <BaseOtpField.Input key={index} className={classes.slot} aria-labelledby={`${id}-label ${id}-slot-${index}`} />
      ))}
      <span hidden id={`${id}-label`}>
        {label}
      </span>
      {slots.map((index) => (
        <span hidden key={index} id={`${id}-slot-${index}`}>
          {`${index + 1} of ${length}`}
        </span>
      ))}
    </BaseOtpField.Root>
  )
}

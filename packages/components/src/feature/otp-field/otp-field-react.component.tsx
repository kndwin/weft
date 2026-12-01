import { OTPField as BaseOtpField } from "@base-ui/react/otp-field"
import * as ReactStyle from "@weft/engine-html-css/react-style"
import { Array } from "effect"
import { useId } from "react"
import { OtpFieldWebRecipe } from "./otp-field.component.recipe.web.ts"

const Root = ReactStyle.make(OtpFieldWebRecipe)(BaseOtpField.Root)
const Slot = ReactStyle.make(OtpFieldWebRecipe, { slot: "slot" })(BaseOtpField.Input)

export const OtpFieldReact = ({
  label,
  length = 6,
  ...root
}: Omit<ReactStyle.PropsOf<typeof Root>, "render" | "children" | "length" | "as"> & {
  readonly label: string
  readonly length?: number | undefined
}) => {
  const id = useId()
  const slots = Array.makeBy(length, (index) => index)
  return (
    <Root {...root} length={length} aria-label={label}>
      {slots.map((index) => (
        <Slot key={index} aria-labelledby={`${id}-label ${id}-slot-${index}`} />
      ))}
      <span hidden id={`${id}-label`}>
        {label}
      </span>
      {slots.map((index) => (
        <span hidden key={index} id={`${id}-slot-${index}`}>
          {`${index + 1} of ${length}`}
        </span>
      ))}
    </Root>
  )
}

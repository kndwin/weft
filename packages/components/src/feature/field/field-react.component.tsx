import { Field as BaseField } from "@base-ui/react/field"
import * as ReactStyle from "@weft/engine-html-css/react-style"
import { Match } from "effect"
import type { ReactNode } from "react"
import { InputReact } from "./input-react.component.tsx"
import { FieldBaseRecipe } from "./field.component.recipe.ts"

const Root = ReactStyle.make(FieldBaseRecipe)(BaseField.Root)
const Label = ReactStyle.make(FieldBaseRecipe, { slot: "label" })(BaseField.Label)
const Description = ReactStyle.make(FieldBaseRecipe, { slot: "description" })(BaseField.Description)
const ErrorMessage = ReactStyle.make(FieldBaseRecipe, { slot: "error" })(BaseField.Error)

export const FieldReact = ({
  label,
  value,
  onValueChange,
  description,
  error,
  invalid,
  disabled,
  placeholder,
  type,
  ...root
}: Omit<ReactStyle.PropsOf<typeof Root>, "render" | "children" | "as"> & {
  readonly label: ReactNode
  readonly value: string
  readonly onValueChange?: ((value: string) => void) | undefined
  readonly description?: ReactNode
  readonly error?: ReactNode
  readonly placeholder?: string | undefined
  readonly type?: string | undefined
}) => (
  <Root {...root} invalid={invalid} disabled={disabled}>
    <Label>{label}</Label>
    <InputReact value={value} onValueChange={onValueChange} placeholder={placeholder} type={type} />
    {Match.value(description).pipe(
      Match.when(undefined, () => null),
      Match.orElse((text) => <Description>{text}</Description>)
    )}
    <ErrorMessage match={invalid === true && disabled !== true}>{error}</ErrorMessage>
  </Root>
)

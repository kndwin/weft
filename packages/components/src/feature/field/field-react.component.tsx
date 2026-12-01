import { Field as BaseField } from "@base-ui/react/field"
import { composeClassName, getRecipeClasses } from "@weft/engine-html-css/Classes"
import { Match } from "effect"
import type { ReactNode } from "react"
import { InputReact } from "./input-react.component.tsx"
import { FieldBaseRecipe } from "./field.component.recipe.ts"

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
  className,
  ...root
}: Omit<BaseField.Root.Props, "className" | "render" | "children"> & {
  readonly label: ReactNode
  readonly value: string
  readonly onValueChange?: ((value: string) => void) | undefined
  readonly description?: ReactNode
  readonly error?: ReactNode
  readonly placeholder?: string | undefined
  readonly type?: string | undefined
  readonly className?: string | undefined
}) => {
  const classes = getRecipeClasses({ recipe: FieldBaseRecipe, props: {} })
  return (
    <BaseField.Root
      {...root}
      invalid={invalid}
      disabled={disabled}
      className={composeClassName({ parts: [classes.root, className] })}
    >
      <BaseField.Label className={classes.label}>{label}</BaseField.Label>
      <InputReact value={value} onValueChange={onValueChange} placeholder={placeholder} type={type} />
      {Match.value(description).pipe(
        Match.when(undefined, () => null),
        Match.orElse((text) => <BaseField.Description className={classes.description}>{text}</BaseField.Description>)
      )}
      <BaseField.Error className={classes.error} match={invalid === true && disabled !== true}>
        {error}
      </BaseField.Error>
    </BaseField.Root>
  )
}

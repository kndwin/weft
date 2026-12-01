import { Button as BaseButton } from "@base-ui/react/button"
import * as ReactStyle from "@weft/engine-html-css/react-style"
import { ButtonWebRecipe } from "./button.component.recipe.web.ts"

const StyledButton = ReactStyle.make(ButtonWebRecipe)(BaseButton)

export type ButtonReactProps = Omit<ReactStyle.PropsOf<typeof StyledButton>, "render" | "as"> & {
  readonly loading?: boolean | undefined
  readonly pressed?: boolean | undefined
  readonly label?: string | undefined
}

export const ButtonReact = ({ loading = false, pressed, label, disabled = false, ...props }: ButtonReactProps) => (
  <StyledButton
    {...props}
    disabled={loading || disabled}
    focusableWhenDisabled={loading || props.focusableWhenDisabled}
    aria-busy={loading || undefined}
    aria-pressed={pressed}
    aria-label={label}
  />
)

export const ButtonLinkReact = ReactStyle.make(ButtonWebRecipe)("a")

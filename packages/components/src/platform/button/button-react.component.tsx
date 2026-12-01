import { Button as BaseButton } from "@base-ui/react/button"
import * as Styled from "@weft/engine-html-css/React"
import { ButtonWebRecipe } from "./button.component.recipe.web.ts"

const StyledButton = Styled.make(ButtonWebRecipe)(BaseButton)

export type ButtonReactProps = Omit<Styled.PropsOf<typeof StyledButton>, "render"> & {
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

export const ButtonLinkReact = Styled.make(ButtonWebRecipe)("a")

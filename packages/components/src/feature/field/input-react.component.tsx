import { Input as BaseInput } from "@base-ui/react/input"
import * as ReactStyle from "@weft/engine-html-css/react-style"
import { InputWebRecipe } from "./input.component.recipe.web.ts"

const Root = ReactStyle.make(InputWebRecipe)(BaseInput)

export const InputReact = ({
  label,
  ...root
}: Omit<ReactStyle.PropsOf<typeof Root>, "render" | "as"> & { readonly label?: string | undefined }) => (
  <Root {...root} aria-label={label} />
)

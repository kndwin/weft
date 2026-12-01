import { Form as BaseForm } from "@base-ui/react/form"
import * as ReactStyle from "@weft/engine-html-css/react-style"
import { FormBaseRecipe } from "./form.component.recipe.ts"

const Root = ReactStyle.make(FormBaseRecipe)(BaseForm)

export const FormReact = ({
  label,
  ...root
}: Omit<ReactStyle.PropsOf<typeof Root>, "render" | "as"> & { readonly label?: string | undefined }) => (
  <Root {...root} aria-label={label} />
)

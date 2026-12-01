import { Form as BaseForm } from "@base-ui/react/form"
import { getRecipeClasses } from "@weft/engine-html-css/Classes"
import { FormBaseRecipe } from "./form.component.recipe.ts"

export const FormReact = ({
  label,
  ...root
}: Omit<BaseForm.Props, "className" | "render"> & { readonly label?: string | undefined }) => (
  <BaseForm {...root} aria-label={label} className={getRecipeClasses({ recipe: FormBaseRecipe, props: {} }).root} />
)

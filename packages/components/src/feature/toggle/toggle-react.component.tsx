import { Toggle as BaseToggle } from "@base-ui/react/toggle"
import * as ReactStyle from "@weft/engine-html-css/react-style"
import { ToggleWebRecipe } from "./toggle.component.recipe.web.ts"

const Root = ReactStyle.make(ToggleWebRecipe)(BaseToggle)

export const ToggleReact = ({
  label,
  ...root
}: Omit<ReactStyle.PropsOf<typeof Root>, "render" | "as"> & { readonly label?: string | undefined }) => (
  <Root {...root} aria-label={label} />
)

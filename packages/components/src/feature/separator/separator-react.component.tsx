import { Separator as BaseSeparator } from "@base-ui/react/separator"
import * as ReactStyle from "@weft/engine-html-css/react-style"
import { Match } from "effect"
import { SeparatorBaseRecipe } from "./separator.component.recipe.ts"

const Root = ReactStyle.make(SeparatorBaseRecipe, { forward: ["orientation"] })(BaseSeparator)

export const SeparatorReact = ({
  decorative,
  orientation = "horizontal",
  ...root
}: Omit<ReactStyle.PropsOf<typeof Root>, "render" | "as"> & {
  readonly decorative?: boolean | undefined
}) => (
  <Root
    {...root}
    orientation={orientation}
    {...Match.value(decorative).pipe(
      Match.when(true, () => ({ role: "none" })),
      Match.orElse(() => ({}))
    )}
  />
)

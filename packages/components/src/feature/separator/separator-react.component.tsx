import { Separator as BaseSeparator } from "@base-ui/react/separator"
import { composeClassName, getRecipeClasses } from "@weft/engine-html-css/Classes"
import { Match } from "effect"
import { SeparatorBaseRecipe } from "./separator.component.recipe.ts"

export const SeparatorReact = ({
  decorative,
  className,
  orientation = "horizontal",
  ...root
}: Omit<BaseSeparator.Props, "className" | "render"> & {
  readonly decorative?: boolean | undefined
  readonly className?: string | undefined
}) => {
  const classes = getRecipeClasses({ recipe: SeparatorBaseRecipe, props: { orientation } })
  return (
    <BaseSeparator
      {...root}
      orientation={orientation}
      {...Match.value(decorative).pipe(
        Match.when(true, () => ({ role: "none" })),
        Match.orElse(() => ({}))
      )}
      className={composeClassName({ parts: [classes.root, className] })}
    />
  )
}

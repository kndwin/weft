import { Button as BaseButton } from "@base-ui/react/button"
import type * as Recipe from "@weft/design-system/Recipe"
import { composeClassName, getRecipeClasses } from "@weft/engine-html-css/Classes"
import { Match } from "effect"
import type { ComponentProps } from "react"
import { ButtonWebRecipe } from "./button.component.recipe.web.ts"

export const ButtonReact = ({
  tone,
  size,
  fill,
  loading,
  pressed,
  label,
  disabled,
  focusableWhenDisabled,
  className,
  ...root
}: Omit<BaseButton.Props, "className" | "render"> &
  Recipe.Props<typeof ButtonWebRecipe> & {
    readonly loading?: boolean | undefined
    readonly pressed?: boolean | undefined
    readonly label?: string | undefined
    readonly className?: string | undefined
  }) => {
  const classes = getRecipeClasses({ recipe: ButtonWebRecipe, props: { tone, size, fill } })
  const busy = loading === true
  return (
    <BaseButton
      {...root}
      disabled={busy || disabled === true}
      focusableWhenDisabled={busy || focusableWhenDisabled === true}
      aria-busy={Match.value(busy).pipe(
        Match.when(true, () => true),
        Match.orElse(() => undefined)
      )}
      aria-pressed={pressed}
      aria-label={label}
      className={composeClassName({ parts: [classes.root, className] })}
    />
  )
}

export const ButtonLinkReact = ({
  tone,
  size,
  fill,
  className,
  ...anchor
}: ComponentProps<"a"> & Recipe.Props<typeof ButtonWebRecipe>) => (
  <a
    {...anchor}
    className={composeClassName({
      parts: [getRecipeClasses({ recipe: ButtonWebRecipe, props: { tone, size, fill } }).root, className]
    })}
  />
)

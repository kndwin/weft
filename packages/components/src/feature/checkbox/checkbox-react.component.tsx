import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox"
import { composeClassName, getRecipeClasses } from "@weft/engine-html-css/Classes"
import { Match } from "effect"
import type { ReactNode } from "react"
import { CheckboxWebRecipe } from "./checkbox.component.recipe.web.ts"

const getIconPath = (indeterminate: boolean) =>
  Match.value(indeterminate).pipe(
    Match.when(true, () => "M6 12h12"),
    Match.orElse(() => "M5 12.5l4.5 4.5L19 7.5")
  )

export const CheckboxReact = ({
  label,
  className,
  ...root
}: Omit<BaseCheckbox.Root.Props, "className" | "render" | "children"> & {
  readonly label?: ReactNode
  readonly className?: string | undefined
}) => {
  const classes = getRecipeClasses({ recipe: CheckboxWebRecipe, props: {} })
  return (
    <label className={composeClassName({ parts: [classes.root, className] })}>
      <BaseCheckbox.Root {...root} className={classes.box}>
        <BaseCheckbox.Indicator className={classes.indicator} keepMounted>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            width="100%"
            height="100%"
          >
            <path d={getIconPath(root.indeterminate === true)} />
          </svg>
        </BaseCheckbox.Indicator>
      </BaseCheckbox.Root>
      {label}
    </label>
  )
}

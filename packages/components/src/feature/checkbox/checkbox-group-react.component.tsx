import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox"
import { CheckboxGroup as BaseCheckboxGroup } from "@base-ui/react/checkbox-group"
import { getRecipeClasses } from "@weft/engine-html-css/Classes"
import { Match } from "effect"
import type { ReactNode } from "react"
import { CheckboxWebRecipe } from "./checkbox.component.recipe.web.ts"
import { CheckboxGroupWebRecipe } from "./checkbox-group.component.recipe.web.ts"

const getIconPath = (indeterminate: boolean) =>
  Match.value(indeterminate).pipe(
    Match.when(true, () => "M6 12h12"),
    Match.orElse(() => "M5 12.5l4.5 4.5L19 7.5")
  )

const GroupBox = ({
  label,
  ...root
}: Omit<BaseCheckbox.Root.Props, "className" | "render" | "children"> & {
  readonly label: ReactNode
}) => {
  const classes = getRecipeClasses({ recipe: CheckboxWebRecipe, props: {} })
  return (
    <label className={classes.root}>
      <BaseCheckbox.Root {...root} className={classes.box}>
        <BaseCheckbox.Indicator
          className={classes.indicator}
          keepMounted
          render={(props, state) => (
            <span {...props}>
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
                <path d={getIconPath(state.indeterminate)} />
              </svg>
            </span>
          )}
        />
      </BaseCheckbox.Root>
      {label}
    </label>
  )
}

export const CheckboxGroupReact = ({
  label,
  items,
  parentLabel,
  allValues,
  ...root
}: Omit<BaseCheckboxGroup.Props, "className" | "render" | "children"> & {
  readonly label: string
  readonly items: ReadonlyArray<{ readonly value: string; readonly label: ReactNode }>
  readonly parentLabel?: ReactNode
}) => {
  const classes = getRecipeClasses({ recipe: CheckboxGroupWebRecipe, props: {} })
  const members = items.map((item) => <GroupBox key={item.value} value={item.value} label={item.label} />)
  return (
    <BaseCheckboxGroup
      {...root}
      allValues={allValues ?? items.map((item) => item.value)}
      aria-label={label}
      className={classes.root}
    >
      {Match.value(parentLabel).pipe(
        Match.when(undefined, () => members),
        Match.orElse((text) => (
          <>
            <GroupBox parent label={text} />
            <div className={classes.items}>{members}</div>
          </>
        ))
      )}
    </BaseCheckboxGroup>
  )
}

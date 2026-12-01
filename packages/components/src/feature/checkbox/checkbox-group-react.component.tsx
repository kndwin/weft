import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox"
import { CheckboxGroup as BaseCheckboxGroup } from "@base-ui/react/checkbox-group"
import * as ReactStyle from "@weft/engine-html-css/react-style"
import { Match } from "effect"
import type { ReactNode } from "react"
import { CheckboxWebRecipe } from "./checkbox.component.recipe.web.ts"
import { CheckboxGroupWebRecipe } from "./checkbox-group.component.recipe.web.ts"

const getIconPath = (indeterminate: boolean) =>
  Match.value(indeterminate).pipe(
    Match.when(true, () => "M6 12h12"),
    Match.orElse(() => "M5 12.5l4.5 4.5L19 7.5")
  )

const BoxRoot = ReactStyle.make(CheckboxWebRecipe)("label")
const Box = ReactStyle.make(CheckboxWebRecipe, { slot: "box" })(BaseCheckbox.Root)
const Indicator = ReactStyle.make(CheckboxWebRecipe, { slot: "indicator" })(BaseCheckbox.Indicator)
const Root = ReactStyle.make(CheckboxGroupWebRecipe)(BaseCheckboxGroup)
const Items = ReactStyle.make(CheckboxGroupWebRecipe, { slot: "items" })("div")

const GroupBox = ({
  label,
  ...root
}: Omit<ReactStyle.PropsOf<typeof Box>, "render" | "children" | "as"> & {
  readonly label: ReactNode
}) => (
  <BoxRoot>
    <Box {...root}>
      <Indicator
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
    </Box>
    {label}
  </BoxRoot>
)

export const CheckboxGroupReact = ({
  label,
  items,
  parentLabel,
  allValues,
  ...root
}: Omit<ReactStyle.PropsOf<typeof Root>, "render" | "children" | "as"> & {
  readonly label: string
  readonly items: ReadonlyArray<{ readonly value: string; readonly label: ReactNode }>
  readonly parentLabel?: ReactNode
}) => {
  const members = items.map((item) => <GroupBox key={item.value} value={item.value} label={item.label} />)
  return (
    <Root {...root} allValues={allValues ?? items.map((item) => item.value)} aria-label={label}>
      {Match.value(parentLabel).pipe(
        Match.when(undefined, () => members),
        Match.orElse((text) => (
          <>
            <GroupBox parent label={text} />
            <Items>{members}</Items>
          </>
        ))
      )}
    </Root>
  )
}

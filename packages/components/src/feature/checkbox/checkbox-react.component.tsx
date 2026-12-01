import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox"
import * as ReactStyle from "@weft/engine-html-css/react-style"
import { Match } from "effect"
import type { ReactNode } from "react"
import { CheckboxWebRecipe } from "./checkbox.component.recipe.web.ts"

const getIconPath = (indeterminate: boolean) =>
  Match.value(indeterminate).pipe(
    Match.when(true, () => "M6 12h12"),
    Match.orElse(() => "M5 12.5l4.5 4.5L19 7.5")
  )

const Root = ReactStyle.make(CheckboxWebRecipe)("label")
const Box = ReactStyle.make(CheckboxWebRecipe, { slot: "box" })(BaseCheckbox.Root)
const Indicator = ReactStyle.make(CheckboxWebRecipe, { slot: "indicator" })(BaseCheckbox.Indicator)

export type CheckboxReactProps = Omit<ReactStyle.PropsOf<typeof Box>, "render" | "children" | "as"> & {
  readonly label?: ReactNode
}

export const CheckboxReact = ({ label, ...box }: CheckboxReactProps) => (
  <Root>
    <Box {...box}>
      <Indicator keepMounted>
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
          <path d={getIconPath(box.indeterminate === true)} />
        </svg>
      </Indicator>
    </Box>
    {label}
  </Root>
)

import type * as Recipe from "@weft/design-system/recipe"
import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import type { ReactNode } from "react"
import { TuiBox } from "../../platform/opentui-react/opentui-react.component.tsx"
import { SectionReactTui } from "./section-react-tui.component.tsx"
import { StackTuiRecipe } from "./stack.component.recipe.tui.ts"

export const StackReactTui = ({
  look,
  ...options
}: Recipe.Props<typeof StackTuiRecipe> & {
  readonly look: Look
  readonly items?: ReadonlyArray<string> | undefined
  readonly children?: ReactNode
}) => {
  const { root } = getTuiStyles({ recipe: StackTuiRecipe, ...look, props: options })
  return (
    <TuiBox style={root.box}>
      {(options.items ?? []).map((label, index) => (
        <SectionReactTui key={index} look={look} surface="muted" pad="3" items={[label]} />
      ))}
      {options.children}
    </TuiBox>
  )
}

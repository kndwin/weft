import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import type { ReactNode } from "react"
import { TuiBox, TuiText } from "../../platform/opentui-react/opentui-react.component.tsx"
import { FieldsetTuiRecipe } from "./fieldset.component.recipe.tui.ts"

export const FieldsetReactTui = ({
  look,
  ...options
}: {
  readonly look: Look
  readonly legend: string
  readonly children: ReactNode
  readonly disabled?: boolean | undefined
}) => {
  const { root, legend } = getTuiStyles({
    recipe: FieldsetTuiRecipe,
    ...look,
    states: { disabled: options.disabled === true }
  })
  return (
    <TuiBox style={{ ...root.box, flexDirection: "column" }}>
      <TuiBox style={{ marginTop: -1, alignSelf: "flex-start", flexDirection: "row" }}>
        <TuiText
          style={{
            ...legend.text,
            attributes: (legend.text.attributes ?? 0) | (root.text.attributes ?? 0),
            bg: root.box.backgroundColor ?? "transparent"
          }}
        >
          {` ${options.legend} `}
        </TuiText>
      </TuiBox>
      {options.children}
    </TuiBox>
  )
}

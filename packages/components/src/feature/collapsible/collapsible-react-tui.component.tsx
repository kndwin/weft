import type * as Recipe from "@weft/design-system/recipe"
import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import type { ReactNode } from "react"
import { TuiBox, TuiText } from "../../platform/opentui-react/opentui-react.component.tsx"
import { CollapsibleTuiRecipe } from "./collapsible.component.recipe.tui.ts"

export const CollapsibleReactTui = ({
  look,
  ...options
}: Recipe.Props<typeof CollapsibleTuiRecipe> & {
  readonly look: Look
  readonly open: boolean
  readonly trigger: string
  readonly content?: string | undefined
  readonly children?: ReactNode
  readonly disabled?: boolean | undefined
  readonly focused?: boolean | undefined
}) => {
  const { root, trigger, icon, panel } = getTuiStyles({
    recipe: CollapsibleTuiRecipe,
    ...look,
    props: options,
    states: { open: options.open, disabled: options.disabled === true, focusVisible: options.focused === true }
  })
  return (
    <TuiBox style={{ ...root.box, flexDirection: "column" }}>
      <TuiBox style={{ ...trigger.box, flexDirection: "row" }}>
        <TuiText style={icon.text}>
          {Match.value(options.open).pipe(
            Match.when(true, () => "▾"),
            Match.orElse(() => "▸")
          )}
        </TuiText>
        <TuiText style={trigger.text}>{options.trigger}</TuiText>
      </TuiBox>
      {Match.value(options.open).pipe(
        Match.when(true, () => (
          <TuiBox style={panel.box}>
            {[options.content ?? []].flat().map((text, index) => (
              <TuiText key={index} style={panel.text}>
                {text}
              </TuiText>
            ))}
            {options.children}
          </TuiBox>
        )),
        Match.orElse(() => null)
      )}
    </TuiBox>
  )
}

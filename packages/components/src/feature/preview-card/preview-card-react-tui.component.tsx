import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import { TuiBox, TuiText } from "../../platform/opentui-react/opentui-react.component.tsx"
import { TextReactTui } from "../../platform/text/text-react-tui.component.tsx"
import { PreviewCardTuiRecipe } from "./preview-card.component.recipe.tui.ts"

export const PreviewCardReactTui = ({
  look,
  ...options
}: {
  readonly look: Look
  readonly trigger: string
  readonly title: string
  readonly description?: string | undefined
  readonly before?: string | undefined
  readonly after?: string | undefined
}) => {
  const { trigger, positioner, popup } = getTuiStyles({ recipe: PreviewCardTuiRecipe, ...look })
  return (
    <TuiBox style={{ flexDirection: "column", alignItems: "flex-start" }}>
      <TuiBox style={{ flexDirection: "row" }}>
        <TuiText>{options.before ?? ""}</TuiText>
        <TuiText style={trigger.text}>{options.trigger}</TuiText>
        <TuiText>{options.after ?? ""}</TuiText>
      </TuiBox>
      <TuiBox style={{ ...positioner.box, flexDirection: "column" }}>
        <TuiBox style={{ ...popup.box, flexDirection: "column" }}>
          <TextReactTui look={look} weight="semibold">
            {options.title}
          </TextReactTui>
          {Match.value(options.description).pipe(
            Match.when(undefined, () => null),
            Match.orElse((text) => (
              <TextReactTui look={look} tone="muted">
                {text}
              </TextReactTui>
            ))
          )}
        </TuiBox>
      </TuiBox>
    </TuiBox>
  )
}

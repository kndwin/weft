import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import { ButtonReactTui } from "../../platform/button/button-react-tui.component.tsx"
import { TuiBox, TuiText } from "../../platform/opentui-react/opentui-react.component.tsx"
import { ToolbarTuiRecipe } from "./toolbar.component.recipe.tui.ts"

export const ToolbarReactTui = ({
  look,
  ...options
}: {
  readonly look: Look
  readonly items: ReadonlyArray<
    | {
        readonly value: string
        readonly label: string
        readonly glyph?: string | undefined
        readonly pressed?: boolean | undefined
        readonly disabled?: boolean | undefined
        readonly focused?: boolean | undefined
      }
    | "separator"
  >
}) => {
  const { root, separator } = getTuiStyles({ recipe: ToolbarTuiRecipe, ...look })
  const rule = <TuiText style={{ fg: separator.box.backgroundColor ?? "" }}>│</TuiText>
  return (
    <TuiBox style={{ ...root.box, flexDirection: "row" }}>
      {options.items.map((entry, index) =>
        Match.value(entry).pipe(
          Match.when("separator", () => (
            <TuiBox
              key={index}
              style={{
                flexDirection: "column",
                marginLeft: separator.box.marginLeft ?? 0,
                marginRight: separator.box.marginRight ?? 0
              }}
            >
              {rule}
              {rule}
              {rule}
            </TuiBox>
          )),
          Match.orElse((item) => (
            <ButtonReactTui
              key={index}
              look={look}
              tone="ghost"
              size="1"
              label={item.glyph ?? item.label}
              pressed={item.pressed === true}
              disabled={item.disabled === true}
              focused={item.focused === true}
            />
          ))
        )
      )}
    </TuiBox>
  )
}

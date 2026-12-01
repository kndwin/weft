import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import { TuiBox, TuiText } from "../../platform/opentui-react/opentui-react.component.tsx"
import { ContextMenuTuiRecipe } from "./context-menu.component.recipe.tui.ts"
import { MenuPopupReactTui } from "./menu-react-tui.component.tsx"

export const ContextMenuReactTui = ({
  look,
  ...options
}: {
  readonly look: Look
  readonly label: string
  readonly open?: boolean | undefined
  readonly items: ReadonlyArray<
    | {
        readonly value: string
        readonly label: string
        readonly shortcut?: string | undefined
        readonly disabled?: boolean | undefined
        readonly danger?: boolean | undefined
      }
    | "separator"
  >
  readonly highlighted?: string | undefined
}) => {
  const open = options.open !== false
  const { area } = getTuiStyles({ recipe: ContextMenuTuiRecipe, ...look, states: { open } })
  return (
    <TuiBox style={{ flexDirection: "column", alignItems: "flex-start" }}>
      <TuiBox style={{ ...area.box, flexDirection: "row", alignItems: "center", justifyContent: "center" }}>
        <TuiText style={area.text}>{options.label}</TuiText>
      </TuiBox>
      {Match.value(open).pipe(
        Match.when(true, () => (
          <TuiBox style={{ flexDirection: "row", paddingLeft: area.box.paddingLeft }}>
            <MenuPopupReactTui look={look} items={options.items} highlighted={options.highlighted} />
          </TuiBox>
        )),
        Match.orElse(() => null)
      )}
    </TuiBox>
  )
}

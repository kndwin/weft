import type * as Recipe from "@weft/design-system/recipe"
import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { TuiBox, TuiText } from "../../platform/opentui-react/opentui-react.component.tsx"
import { NavigationMenuTuiRecipe } from "./navigation-menu.component.recipe.tui.ts"

export const NavigationMenuReactTui = ({
  look,
  ...options
}: Recipe.Props<typeof NavigationMenuTuiRecipe> & {
  readonly look: Look
  readonly label: string
  readonly links: ReadonlyArray<{
    readonly href: string
    readonly label: string
    readonly active?: boolean | undefined
  }>
  readonly focused?: string | undefined
}) => {
  const { root, list } = getTuiStyles({ recipe: NavigationMenuTuiRecipe, ...look, props: options })
  return (
    <TuiBox style={{ ...root.box, flexDirection: "column", alignItems: "flex-start" }}>
      <TuiBox style={{ flexDirection: "row", ...list.box }}>
        {options.links.map(({ href, label, active }) => {
          const { link } = getTuiStyles({
            recipe: NavigationMenuTuiRecipe,
            ...look,
            props: options,
            states: { active: active === true, focusVisible: options.focused === href }
          })
          return (
            <TuiBox key={href} style={{ ...link.box, flexDirection: "row" }}>
              <TuiText style={link.text}>{label}</TuiText>
            </TuiBox>
          )
        })}
      </TuiBox>
    </TuiBox>
  )
}

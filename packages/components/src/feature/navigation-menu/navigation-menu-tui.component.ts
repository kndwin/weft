import type { OpenTui } from "@effect/ui-opentui"
import type * as Recipe from "@weft/design-system/recipe"
import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { NavigationMenuTuiRecipe } from "./navigation-menu.component.recipe.tui.ts"

export const NavigationMenuTui = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  options: Recipe.Props<typeof NavigationMenuTuiRecipe> & {
    readonly label: string
    readonly links: ReadonlyArray<{
      readonly href: string
      readonly label: string
      readonly active?: boolean | undefined
    }>
    readonly focused?: string | undefined
  }
) => {
  const { root, list } = getTuiStyles({ recipe: NavigationMenuTuiRecipe, ...look, props: options })
  return h.box.style({ ...root.box, flexDirection: "column", alignItems: "flex-start" }).children(
    h.box.style({ flexDirection: "row", ...list.box }).children(
      ...options.links.map(({ href, label, active }) => {
        const { link } = getTuiStyles({
          recipe: NavigationMenuTuiRecipe,
          ...look,
          props: options,
          states: { active: active === true, focusVisible: options.focused === href }
        })
        return h.box.style({ ...link.box, flexDirection: "row" }).children(h.text.style(link.text).children(label))
      })
    )
  )
}

import { NavigationMenu as BaseNavigationMenu } from "@base-ui/react/navigation-menu"
import type * as Recipe from "@weft/design-system/Recipe"
import { getRecipeClasses } from "@weft/engine-html-css/Classes"
import { NavigationMenuWebRecipe } from "./navigation-menu.component.recipe.web.ts"

export const NavigationMenuReact = ({
  label,
  links,
  orientation,
  ...root
}: Omit<BaseNavigationMenu.Root.Props, "className" | "render" | "children" | "orientation"> &
  Recipe.Props<typeof NavigationMenuWebRecipe> & {
    readonly label: string
    readonly links: ReadonlyArray<{ readonly href: string; readonly label: string; readonly active?: boolean }>
  }) => {
  const classes = getRecipeClasses({ recipe: NavigationMenuWebRecipe, props: { orientation } })
  return (
    <BaseNavigationMenu.Root
      {...root}
      orientation={orientation ?? "horizontal"}
      className={classes.root}
      aria-label={label}
    >
      <BaseNavigationMenu.List className={classes.list}>
        {links.map(({ href, label: text, active }) => (
          <BaseNavigationMenu.Item key={href} className={classes.item}>
            <BaseNavigationMenu.Link className={classes.link} href={href} active={active === true}>
              {text}
            </BaseNavigationMenu.Link>
          </BaseNavigationMenu.Item>
        ))}
      </BaseNavigationMenu.List>
    </BaseNavigationMenu.Root>
  )
}

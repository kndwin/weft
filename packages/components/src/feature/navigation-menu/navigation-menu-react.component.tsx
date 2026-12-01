import { NavigationMenu as BaseNavigationMenu } from "@base-ui/react/navigation-menu"
import * as ReactStyle from "@weft/engine-html-css/react-style"
import { NavigationMenuWebRecipe } from "./navigation-menu.component.recipe.web.ts"

const Root = ReactStyle.make(NavigationMenuWebRecipe, { forward: ["orientation"] })(BaseNavigationMenu.Root)
const List = ReactStyle.make(NavigationMenuWebRecipe, { slot: "list" })(BaseNavigationMenu.List)
const Item = ReactStyle.make(NavigationMenuWebRecipe, { slot: "item" })(BaseNavigationMenu.Item)
const Link = ReactStyle.make(NavigationMenuWebRecipe, { slot: "link" })(BaseNavigationMenu.Link)

export const NavigationMenuReact = ({
  label,
  links,
  orientation,
  ...root
}: Omit<ReactStyle.PropsOf<typeof Root>, "render" | "children" | "as"> & {
  readonly label: string
  readonly links: ReadonlyArray<{ readonly href: string; readonly label: string; readonly active?: boolean }>
}) => (
  <Root {...root} orientation={orientation ?? "horizontal"} aria-label={label}>
    <List orientation={orientation}>
      {links.map(({ href, label: text, active }) => (
        <Item key={href} orientation={orientation}>
          <Link href={href} active={active === true} orientation={orientation}>
            {text}
          </Link>
        </Item>
      ))}
    </List>
  </Root>
)

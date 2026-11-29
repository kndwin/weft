import { NavigationMenuNative } from "@weft/components/navigation-menu-native"
import { NavigationMenuTui } from "@weft/components/navigation-menu-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "navigation-menu",
  layout: "column",
  showcase: [
    {
      label: "Docs sections",
      focused: "/tokens",
      links: [
        { href: "/", label: "Introduction" },
        { href: "/components", label: "Components", active: true },
        { href: "/tokens", label: "Tokens" }
      ]
    },
    {
      label: "Settings",
      orientation: "vertical",
      links: [
        { href: "/account", label: "Account" },
        { href: "/billing", label: "Billing", active: true },
        { href: "/team", label: "Team" },
        { href: "/security", label: "Security" }
      ]
    }
  ],
  tui: {
    component: "NavigationMenuTui",
    module: "navigation-menu-tui",
    render: (h, look, props) => NavigationMenuTui(h, look as never, props as never)
  },
  native: {
    component: "NavigationMenuNative",
    module: "navigation-menu-native",
    render: (h, look, props) => NavigationMenuNative(h, look as never, props as never)
  }
}

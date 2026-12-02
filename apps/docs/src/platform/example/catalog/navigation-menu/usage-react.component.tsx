import { NavigationMenuReact } from "@weft/components/navigation-menu-react"

export const title = "Usage"
export const order = 1

export const SiteNav = () => (
  <NavigationMenuReact
    label="Main"
    links={[
      { href: "#overview", label: "Overview" },
      { href: "#pricing", label: "Pricing", active: true },
      { href: "#docs", label: "Docs" },
      { href: "#blog", label: "Blog" }
    ]}
  />
)

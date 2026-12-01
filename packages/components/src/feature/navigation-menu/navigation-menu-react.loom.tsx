import * as LoomReact from "@weft/loom/loom-react"
import { HtmlLocator } from "@effect/ui/html/testing"
import { NavigationMenuReact } from "./navigation-menu-react.component.tsx"

export const NavigationMenuReactLoom = LoomReact.make({
  title: "Navigation Menu",
  args: {
    label: "Docs sections",
    orientation: "horizontal" as "horizontal" | "vertical",
    links: [
      { href: "#introduction", label: "Introduction" },
      { href: "#components", label: "Components", active: true },
      { href: "#tokens", label: "Tokens" }
    ]
  },
  render: (args) => <NavigationMenuReact label={args.label} orientation={args.orientation} links={args.links} />,

  scenarios: {
    "presses escape": {
      args: {},
      quiet: true,
      steps: [
        (root: HTMLElement) =>
          HtmlLocator.keydown(HtmlLocator.getByRole(root, "link", { name: "Components" }), "Escape")
      ]
    },

    "presses outside": {
      args: {},
      quiet: true,
      steps: [(root: HTMLElement) => HtmlLocator.click(root)]
    },

    "leaves and comes back": {
      args: {},
      quiet: true,
      steps: [
        (root: HTMLElement) =>
          HtmlLocator.getByRole(root, "navigation", { name: "Docs sections" }).dispatchEvent(
            new MouseEvent("mouseleave", { bubbles: false })
          ),
        (root: HTMLElement) =>
          HtmlLocator.getByRole(root, "navigation", { name: "Docs sections" }).dispatchEvent(
            new MouseEvent("mouseenter", { bubbles: false })
          )
      ]
    },

    vertical: {
      args: { orientation: "vertical" },
      quiet: true,
      steps: [(root: HTMLElement) => HtmlLocator.getByRole(root, "link", { name: "Tokens" }).focus()]
    }
  }
})

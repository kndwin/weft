import * as Loom from "@weft/loom/loom"
import { NavigationMenu } from "./navigation-menu.component.ts"

export const NavigationMenuLoom = Loom.make({
  title: "Navigation Menu",
  args: {
    label: "Docs sections",
    orientation: "horizontal",
    links: [
      { href: "#introduction", label: "Introduction" },
      { href: "#components", label: "Components", active: true },
      { href: "#tokens", label: "Tokens" }
    ]
  },
  render: (h, args) => NavigationMenu(h, args),

  scenarios: {
    "presses escape": [{ _tag: "PressedEscape" }],

    "presses outside": [{ _tag: "PressedOutside" }],

    "leaves and comes back": [{ _tag: "LeftHoverArea" }, { _tag: "ReturnedToHoverArea" }],

    vertical: {
      args: { orientation: "vertical" },
      steps: [{ _tag: "FocusedOutside" }]
    }
  }
})

import * as Loom from "@weft/loom/loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { Toggle } from "./toggle.component.ts"

export const ToggleLoom = Loom.make({
  title: "Toggle",
  args: {
    label: "Bold",
    children: "B",
    size: "2",
    pressed: false,
    disabled: false
  },
  render: (h, args) => Toggle(h, { ...args, onToggle: ({ pressed }) => ({ pressed }) }),

  scenarios: {
    presses: [(root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Bold" }))],

    "presses twice": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Bold" })),
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Bold" }))
    ],

    "click while disabled": {
      args: { disabled: true },
      quiet: true,
      steps: [(root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Bold" }))]
    }
  }
})

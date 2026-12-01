import * as Loom from "@weft/loom/Loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { Switch } from "./switch.component.ts"

export const SwitchLoom = Loom.make({
  title: "Switch",
  args: {
    label: "Email updates",
    checked: true,
    disabled: false
  },
  render: (h, args) => Switch(h, { ...args, onToggle: ({ checked }) => ({ checked }) }),

  scenarios: {
    "turns off": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "switch", { name: "Email updates" }))
    ],

    "turns off then on": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "switch", { name: "Email updates" })),
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "switch", { name: "Email updates" }))
    ],

    "click while disabled": {
      args: { disabled: true },
      quiet: true,
      steps: [
        (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "switch", { name: "Email updates" }))
      ]
    }
  }
})

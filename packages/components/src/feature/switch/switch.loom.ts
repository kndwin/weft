import * as Loom from "@weft/loom/Loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { Switch } from "./switch.component.ts"

const flip = (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "switch", { name: "Email updates" }))

export const SwitchLoom = Loom.make({
  title: "Switch",
  args: {
    label: "Email updates",
    checked: true,
    disabled: false
  },
  render: (h, args) => Switch(h, { ...args, onToggle: ({ checked }) => ({ checked }) }),

  scenarios: {
    "turns off": [flip],

    "turns off then on": [flip, flip],

    "click while disabled": {
      args: { disabled: true },
      quiet: true,
      steps: [flip]
    }
  }
})

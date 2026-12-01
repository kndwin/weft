import * as Loom from "@weft/loom/Loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { Toggle } from "./toggle.component.ts"

const press = (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Bold" }))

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
    presses: [press],

    "presses twice": [press, press],

    "click while disabled": {
      args: { disabled: true },
      quiet: true,
      steps: [press]
    }
  }
})

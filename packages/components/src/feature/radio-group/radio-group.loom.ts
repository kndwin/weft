import * as Loom from "@weft/loom/loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { RadioGroup } from "./radio-group.component.ts"

export const RadioGroupLoom = Loom.make({
  title: "Radio Group",
  args: {
    label: "Plan",
    value: "pro",
    orientation: "vertical",
    disabled: false,
    items: [
      { value: "hobby", label: "Hobby" },
      { value: "pro", label: "Pro" },
      { value: "team", label: "Team" },
      { value: "enterprise", label: "Enterprise (contact us)", disabled: true }
    ]
  },
  render: (h, args) => RadioGroup(h, { ...args, onPick: ({ value }) => ({ value }) }),

  scenarios: {
    "picks team then hobby": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "radio", { name: "Team" })),
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "radio", { name: "Hobby" }))
    ],

    "moves with the arrow keys": [
      (root: HTMLElement) => HtmlLocator.keydown(HtmlLocator.getByRole(root, "radio", { name: "Pro" }), "ArrowDown"),
      (root: HTMLElement) => HtmlLocator.keydown(HtmlLocator.getByRole(root, "radio", { name: "Team" }), "ArrowUp")
    ],

    "skips the disabled plan": {
      args: { value: "team" },
      steps: [
        (root: HTMLElement) => HtmlLocator.keydown(HtmlLocator.getByRole(root, "radio", { name: "Team" }), "ArrowDown")
      ]
    },

    "starts with nothing picked": {
      args: { value: null, orientation: "horizontal" },
      steps: [(root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "radio", { name: "Hobby" }))]
    }
  }
})

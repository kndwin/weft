import * as Loom from "@weft/loom/Loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { RadioGroup } from "./radio-group.component.ts"

const radio = (root: HTMLElement, name: string) => HtmlLocator.getByRole(root, "radio", { name })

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
      (root: HTMLElement) => HtmlLocator.click(radio(root, "Team")),
      (root: HTMLElement) => HtmlLocator.click(radio(root, "Hobby"))
    ],

    "moves with the arrow keys": [
      (root: HTMLElement) => HtmlLocator.keydown(radio(root, "Pro"), "ArrowDown"),
      (root: HTMLElement) => HtmlLocator.keydown(radio(root, "Team"), "ArrowUp")
    ],

    "skips the disabled plan": {
      args: { value: "team" },
      steps: [(root: HTMLElement) => HtmlLocator.keydown(radio(root, "Team"), "ArrowDown")]
    },

    "starts with nothing picked": {
      args: { value: null, orientation: "horizontal" },
      steps: [(root: HTMLElement) => HtmlLocator.click(radio(root, "Hobby"))]
    }
  }
})

import * as Loom from "@weft/loom/Loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { Checkbox } from "./checkbox.component.ts"

const box = (root: HTMLElement) => HtmlLocator.getByRole(root, "checkbox", { name: "Accept the terms" })

export const CheckboxLoom = Loom.make({
  title: "Checkbox",
  args: {
    label: "Accept the terms",
    checked: false,
    indeterminate: false,
    disabled: false
  },
  render: (h, args) => Checkbox(h, { ...args, onToggle: ({ checked }) => ({ checked, indeterminate: false }) }),

  scenarios: {
    "checks then unchecks": [
      (root: HTMLElement) => HtmlLocator.click(box(root)),
      (root: HTMLElement) => HtmlLocator.click(box(root))
    ],

    "checks from mixed": {
      args: { checked: false, indeterminate: true },
      steps: [(root: HTMLElement) => HtmlLocator.click(box(root))]
    },

    "ignores the enter key": [(root: HTMLElement) => HtmlLocator.keydown(box(root), "Enter")],

    "click while disabled": {
      args: { disabled: true },
      quiet: true,
      steps: [(root: HTMLElement) => HtmlLocator.click(box(root))]
    }
  }
})

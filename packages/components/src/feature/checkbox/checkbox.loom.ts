import * as Loom from "@weft/loom/loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { Checkbox } from "./checkbox.component.ts"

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
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "checkbox", { name: "Accept the terms" })),
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "checkbox", { name: "Accept the terms" }))
    ],

    "checks from mixed": {
      args: { checked: false, indeterminate: true },
      steps: [
        (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "checkbox", { name: "Accept the terms" }))
      ]
    },

    "ignores the enter key": [
      (root: HTMLElement) =>
        HtmlLocator.keydown(HtmlLocator.getByRole(root, "checkbox", { name: "Accept the terms" }), "Enter")
    ],

    "click while disabled": {
      args: { disabled: true },
      quiet: true,
      steps: [
        (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "checkbox", { name: "Accept the terms" }))
      ]
    }
  }
})

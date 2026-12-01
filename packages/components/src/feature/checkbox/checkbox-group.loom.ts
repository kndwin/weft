import * as Loom from "@weft/loom/Loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { CheckboxGroup } from "./checkbox-group.component.ts"

export const CheckboxGroupLoom = Loom.make({
  title: "Checkbox Group",
  args: {
    label: "Permissions",
    parentLabel: "All permissions",
    disabled: false,
    items: [
      { value: "read", label: "Read" },
      { value: "write", label: "Write" },
      { value: "admin", label: "Admin" }
    ],
    value: ["read"]
  },
  render: (h, args) => CheckboxGroup(h, { ...args, onUpdate: ({ value }) => ({ value }) }),

  scenarios: {
    "checks write then admin": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "checkbox", { name: "Write" })),
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "checkbox", { name: "Admin" }))
    ],

    "unchecks read": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "checkbox", { name: "Read" }))
    ],

    "checks all with the parent": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "checkbox", { name: "All permissions" }))
    ],

    "cycles the parent": {
      args: { value: ["write"] },
      steps: [
        (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "checkbox", { name: "All permissions" })),
        (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "checkbox", { name: "All permissions" })),
        (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "checkbox", { name: "All permissions" }))
      ]
    }
  }
})

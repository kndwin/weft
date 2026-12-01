import * as Loom from "@weft/loom/Loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { CheckboxGroup } from "./checkbox-group.component.ts"

const box = (name: string) => (root: HTMLElement) =>
  HtmlLocator.click(HtmlLocator.getByRole(root, "checkbox", { name }))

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
    "checks write then admin": [box("Write"), box("Admin")],

    "unchecks read": [box("Read")],

    "checks all with the parent": [box("All permissions")],

    "cycles the parent": {
      args: { value: ["write"] },
      steps: [box("All permissions"), box("All permissions"), box("All permissions")]
    }
  }
})

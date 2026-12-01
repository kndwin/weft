import * as LoomReact from "@weft/loom/loom-react"
import { HtmlLocator } from "@effect/ui/html/testing"
import { CheckboxGroupReact } from "./checkbox-group-react.component.tsx"

export const CheckboxGroupReactLoom = LoomReact.make({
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
  render: (args, update) => (
    <CheckboxGroupReact
      label={args.label}
      parentLabel={args.parentLabel}
      disabled={args.disabled}
      items={args.items}
      value={args.value}
      onValueChange={(value) => update({ value })}
    />
  ),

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

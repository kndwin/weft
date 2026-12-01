import * as LoomReact from "@weft/loom/loom-react"
import { HtmlLocator } from "@effect/ui/html/testing"
import { CheckboxReact } from "./checkbox-react.component.tsx"

export const CheckboxReactLoom = LoomReact.make({
  title: "Checkbox",
  args: {
    label: "Accept the terms",
    checked: false,
    indeterminate: false,
    disabled: false
  },
  render: (args, update) => (
    <CheckboxReact
      label={args.label}
      checked={args.checked}
      indeterminate={args.indeterminate}
      disabled={args.disabled}
      onCheckedChange={(checked) => update({ checked, indeterminate: false })}
    />
  ),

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

    "click while disabled": {
      args: { disabled: true },
      quiet: true,
      steps: [
        (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "checkbox", { name: "Accept the terms" }))
      ]
    }
  }
})

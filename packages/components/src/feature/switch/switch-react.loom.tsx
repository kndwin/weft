import * as LoomReact from "@weft/loom/loom-react"
import { HtmlLocator } from "@effect/ui/html/testing"
import { SwitchReact } from "./switch-react.component.tsx"

export const SwitchReactLoom = LoomReact.make({
  title: "Switch",
  args: {
    label: "Email updates",
    checked: true,
    disabled: false
  },
  render: (args, update) => (
    <SwitchReact
      label={args.label}
      checked={args.checked}
      disabled={args.disabled}
      onCheckedChange={(checked) => update({ checked })}
    />
  ),

  scenarios: {
    "turns off": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "switch", { name: "Email updates" }))
    ],

    "turns off then on": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "switch", { name: "Email updates" })),
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "switch", { name: "Email updates" }))
    ],

    "click while disabled": {
      args: { disabled: true },
      quiet: true,
      steps: [
        (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "switch", { name: "Email updates" }))
      ]
    }
  }
})

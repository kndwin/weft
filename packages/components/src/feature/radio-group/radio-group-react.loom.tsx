import * as LoomReact from "@weft/loom/loom-react"
import { HtmlLocator } from "@effect/ui/html/testing"
import { RadioGroupReact } from "./radio-group-react.component.tsx"

export const RadioGroupReactLoom = LoomReact.make({
  title: "Radio Group",
  args: {
    label: "Plan",
    value: "pro" as string | null,
    orientation: "vertical" as "vertical" | "horizontal",
    disabled: false,
    items: [
      { value: "hobby", label: "Hobby" },
      { value: "pro", label: "Pro" },
      { value: "team", label: "Team" },
      { value: "enterprise", label: "Enterprise (contact us)", disabled: true }
    ]
  },
  render: (args, update) => (
    <RadioGroupReact
      label={args.label}
      value={args.value}
      orientation={args.orientation}
      disabled={args.disabled}
      items={args.items}
      onValueChange={(value) => update({ value })}
    />
  ),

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

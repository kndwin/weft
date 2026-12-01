import * as LoomReact from "@weft/loom/loom-react"
import { HtmlLocator } from "@effect/ui/html/testing"
import { ToggleReact } from "./toggle-react.component.tsx"

export const ToggleReactLoom = LoomReact.make({
  title: "Toggle",
  args: {
    label: "Bold",
    children: "B",
    size: "2" as const,
    pressed: false,
    disabled: false
  },
  render: (args, update) => (
    <ToggleReact
      label={args.label}
      size={args.size}
      pressed={args.pressed}
      disabled={args.disabled}
      onPressedChange={(pressed) => update({ pressed })}
    >
      {args.children}
    </ToggleReact>
  ),

  scenarios: {
    presses: [(root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Bold" }))],

    "presses twice": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Bold" })),
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Bold" }))
    ],

    "click while disabled": {
      args: { disabled: true },
      quiet: true,
      steps: [(root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Bold" }))]
    }
  }
})

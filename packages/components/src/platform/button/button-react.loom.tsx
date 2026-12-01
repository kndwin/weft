import * as LoomReact from "@weft/loom/loom-react"
import { HtmlLocator } from "@effect/ui/html/testing"
import { ButtonReact } from "./button-react.component.tsx"

export const ButtonReactLoom = LoomReact.make({
  title: "Button",
  args: {
    children: "Save",
    tone: "primary" as const,
    size: "2" as const,
    disabled: false,
    loading: false,
    presses: 0
  },
  render: (args, update) => (
    <ButtonReact
      tone={args.tone}
      size={args.size}
      disabled={args.disabled}
      loading={args.loading}
      onClick={() => update({ presses: args.presses + 1 })}
    >
      {args.children}
    </ButtonReact>
  ),

  scenarios: {
    presses: [(root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Save" }))],

    "presses twice": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Save" })),
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Save" }))
    ],

    "press while disabled": {
      args: { disabled: true },
      quiet: true,
      steps: [(root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Save" }))]
    },

    "press while loading": {
      args: { loading: true },
      quiet: true,
      steps: [(root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Save" }))]
    }
  }
})

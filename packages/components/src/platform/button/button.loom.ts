import * as Loom from "@weft/loom/loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { Button } from "./button.component.ts"

export const ButtonLoom = Loom.make({
  title: "Button",
  args: {
    children: "Save",
    tone: "primary",
    size: "2",
    disabled: false,
    loading: false,
    presses: 0
  },
  render: (h, args) =>
    Button(h, {
      children: args.children,
      tone: args.tone,
      size: args.size,
      disabled: args.disabled,
      loading: args.loading,
      onPress: { presses: args.presses + 1 }
    }),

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

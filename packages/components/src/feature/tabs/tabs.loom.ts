import * as Loom from "@weft/loom/Loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { Tabs } from "./tabs.component.ts"

const tab = (root: HTMLElement, name: string) => HtmlLocator.getByRole(root, "tab", { name })

export const TabsLoom = Loom.make({
  title: "Tabs",
  args: {
    label: "Account",
    value: "profile",
    tabs: [
      { value: "profile", label: "Profile", content: "Your name, photo and bio." },
      { value: "security", label: "Security", content: "Passwords and two-factor sign-in." },
      { value: "billing", label: "Billing", content: "Invoices and payment methods." },
      { value: "danger", label: "Danger zone", content: "Delete your account.", disabled: true }
    ]
  },
  render: (h, args) =>
    Tabs(h, {
      ...args,
      tabs: args.tabs.map((entry) => ({ ...entry, content: [h.p.children(entry.content)] })),
      onSelect: ({ value }) => ({ value })
    }),

  scenarios: {
    "switches to security": [(root: HTMLElement) => HtmlLocator.click(tab(root, "Security"))],

    "switches to billing then back": [
      (root: HTMLElement) => HtmlLocator.click(tab(root, "Billing")),
      (root: HTMLElement) => HtmlLocator.click(tab(root, "Profile"))
    ],

    "moves with arrow keys": [
      (root: HTMLElement) => HtmlLocator.keydown(tab(root, "Profile"), "ArrowRight"),
      (root: HTMLElement) => HtmlLocator.keydown(tab(root, "Security"), "ArrowRight")
    ],

    "jumps to the last tab": [(root: HTMLElement) => HtmlLocator.keydown(tab(root, "Profile"), "End")]
  }
})

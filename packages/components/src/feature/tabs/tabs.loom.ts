import * as Loom from "@weft/loom/loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { Tabs } from "./tabs.component.ts"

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
    "switches to security": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "tab", { name: "Security" }))
    ],

    "switches to billing then back": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "tab", { name: "Billing" })),
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "tab", { name: "Profile" }))
    ],

    "moves with arrow keys": [
      (root: HTMLElement) => HtmlLocator.keydown(HtmlLocator.getByRole(root, "tab", { name: "Profile" }), "ArrowRight"),
      (root: HTMLElement) => HtmlLocator.keydown(HtmlLocator.getByRole(root, "tab", { name: "Security" }), "ArrowRight")
    ],

    "jumps to the last tab": [
      (root: HTMLElement) => HtmlLocator.keydown(HtmlLocator.getByRole(root, "tab", { name: "Profile" }), "End")
    ]
  }
})

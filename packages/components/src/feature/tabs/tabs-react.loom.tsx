import * as LoomReact from "@weft/loom/loom-react"
import { HtmlLocator } from "@effect/ui/html/testing"
import { TabsReact } from "./tabs-react.component.tsx"

export const TabsReactLoom = LoomReact.make({
  title: "Tabs",
  args: {
    label: "Account",
    value: "profile" as string | null,
    tabs: [
      { value: "profile", label: "Profile", content: "Your name, photo and bio." },
      { value: "security", label: "Security", content: "Passwords and two-factor sign-in." },
      { value: "billing", label: "Billing", content: "Invoices and payment methods." },
      { value: "danger", label: "Danger zone", content: "Delete your account.", disabled: true }
    ]
  },
  render: (args, update) => (
    <TabsReact
      label={args.label}
      value={args.value}
      tabs={args.tabs.map((entry) => ({ ...entry, content: <p>{entry.content}</p> }))}
      onValueChange={(value: string) => update({ value })}
    />
  ),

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

    "jumps to the last tab": {
      args: {},
      quiet: true,
      steps: [
        (root: HTMLElement) => HtmlLocator.keydown(HtmlLocator.getByRole(root, "tab", { name: "Profile" }), "End")
      ]
    }
  }
})

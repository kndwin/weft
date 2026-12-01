import * as LoomReact from "@weft/loom/loom-react"
import { HtmlLocator } from "@effect/ui/html/testing"
import { SelectReact } from "./select-react.component.tsx"

export const SelectReactLoom = LoomReact.make({
  title: "Select",
  args: {
    label: "Fruit",
    value: null as string | null,
    open: false,
    disabled: false,
    items: [
      { value: "apple", label: "Apple" },
      { value: "pear", label: "Pear" }
    ]
  },
  render: (args, update) => (
    <SelectReact
      label={args.label}
      value={args.value}
      open={args.open}
      disabled={args.disabled}
      items={args.items}
      onOpenChange={(open) => update({ open })}
      onValueChange={(value) => update({ value })}
    />
  ),

  scenarios: {
    opens: [(root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "combobox", { name: "Fruit" }))],

    "picks apple then pear": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "combobox", { name: "Fruit" })),
      (root: HTMLElement) =>
        HtmlLocator.click(HtmlLocator.getByRole(root.ownerDocument.body, "option", { name: "Apple" })),
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "combobox", { name: "Fruit" })),
      (root: HTMLElement) =>
        HtmlLocator.click(HtmlLocator.getByRole(root.ownerDocument.body, "option", { name: "Pear" }))
    ],

    "opens then closes": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "combobox", { name: "Fruit" })),
      (root: HTMLElement) => HtmlLocator.keydown(HtmlLocator.getByRole(root.ownerDocument.body, "listbox"), "Escape")
    ],

    "opens with the keyboard": [
      (root: HTMLElement) =>
        HtmlLocator.keydown(HtmlLocator.getByRole(root, "combobox", { name: "Fruit" }), "ArrowDown")
    ],

    "click while disabled": {
      args: { disabled: true },
      quiet: true,
      steps: [(root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "combobox", { name: "Fruit" }))]
    }
  }
})

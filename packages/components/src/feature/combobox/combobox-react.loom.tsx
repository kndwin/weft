import * as LoomReact from "@weft/loom/loom-react"
import { HtmlLocator } from "@effect/ui/html/testing"
import { ComboboxReact } from "./combobox-react.component.tsx"

export const ComboboxReactLoom = LoomReact.make({
  title: "Combobox",
  args: {
    label: "Fruit",
    placeholder: "Search fruit",
    value: null as string | null,
    inputValue: "",
    open: false,
    disabled: false,
    highlighted: null as string | null,
    items: [
      { value: "apple", label: "Apple" },
      { value: "banana", label: "Banana" },
      { value: "cherry", label: "Cherry" },
      { value: "grape", label: "Grape" },
      { value: "mango", label: "Mango" },
      { value: "pear", label: "Pear" }
    ]
  },
  render: (args, update) => (
    <ComboboxReact
      label={args.label}
      placeholder={args.placeholder}
      value={args.value}
      inputValue={args.inputValue}
      open={args.open}
      disabled={args.disabled}
      items={args.items}
      onOpenChange={(open) => update({ open })}
      onValueChange={(value) => update({ value })}
      onInputValueChange={(inputValue) => update({ inputValue })}
      onItemHighlighted={(highlighted) => update({ highlighted: highlighted ?? null })}
    />
  ),

  scenarios: {
    "types to filter": [
      (root: HTMLElement) => HtmlLocator.type(HtmlLocator.getByRole(root, "combobox", { name: "Fruit" }), "an")
    ],

    "picks with the keyboard": [
      (root: HTMLElement) => HtmlLocator.type(HtmlLocator.getByRole(root, "combobox", { name: "Fruit" }), "ap"),
      (root: HTMLElement) =>
        HtmlLocator.keydown(HtmlLocator.getByRole(root, "combobox", { name: "Fruit" }), "ArrowDown"),
      (root: HTMLElement) => HtmlLocator.keydown(HtmlLocator.getByRole(root, "combobox", { name: "Fruit" }), "Enter")
    ],

    "opens from the button": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Open popup" }))
    ],

    "picks pear": {
      args: { open: true },
      steps: [
        (root: HTMLElement) =>
          HtmlLocator.click(HtmlLocator.getByRole(root.ownerDocument.body, "option", { name: "Pear", hidden: true }))
      ]
    },

    "click while disabled": {
      args: { disabled: true },
      quiet: true,
      steps: [(root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Open popup" }))]
    }
  }
})

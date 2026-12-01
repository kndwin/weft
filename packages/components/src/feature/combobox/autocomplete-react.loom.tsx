import * as LoomReact from "@weft/loom/loom-react"
import { HtmlLocator } from "@effect/ui/html/testing"
import { AutocompleteReact } from "./autocomplete-react.component.tsx"

export const AutocompleteReactLoom = LoomReact.make({
  title: "Autocomplete",
  args: {
    label: "Tag",
    placeholder: "Type a tag",
    value: "",
    open: false,
    disabled: false,
    highlighted: null as string | null,
    items: [
      { value: "effect", label: "effect" },
      { value: "schema", label: "schema" },
      { value: "stream", label: "stream" },
      { value: "layer", label: "layer" },
      { value: "fiber", label: "fiber" },
      { value: "scope", label: "scope" }
    ]
  },
  render: (args, update) => (
    <AutocompleteReact
      label={args.label}
      placeholder={args.placeholder}
      value={args.value}
      open={args.open}
      disabled={args.disabled}
      items={args.items}
      onOpenChange={(open) => update({ open })}
      onValueChange={(value) => update({ value })}
      onItemHighlighted={(item) => update({ highlighted: item?.value ?? null })}
    />
  ),

  scenarios: {
    "types a tag": [
      (root: HTMLElement) => HtmlLocator.type(HtmlLocator.getByRole(root, "combobox", { name: "Tag" }), "sc")
    ],

    "picks a suggestion with the keyboard": [
      (root: HTMLElement) => HtmlLocator.type(HtmlLocator.getByRole(root, "combobox", { name: "Tag" }), "s"),
      (root: HTMLElement) => HtmlLocator.keydown(HtmlLocator.getByRole(root, "combobox", { name: "Tag" }), "ArrowDown"),
      (root: HTMLElement) => HtmlLocator.keydown(HtmlLocator.getByRole(root, "combobox", { name: "Tag" }), "Enter")
    ],

    "picks a suggestion with a click": {
      args: { open: true, value: "s" },
      steps: [
        (root: HTMLElement) =>
          HtmlLocator.click(HtmlLocator.getByRole(root.ownerDocument.body, "option", { name: "stream", hidden: true }))
      ]
    },

    clears: {
      args: { value: "effect" },
      steps: [(root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Clear" }))]
    },

    "clear while disabled": {
      args: { value: "effect", disabled: true },
      quiet: true,
      steps: [(root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Clear" }))]
    }
  }
})

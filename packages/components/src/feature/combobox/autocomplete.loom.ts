import * as Loom from "@weft/loom/Loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { Autocomplete } from "./autocomplete.component.ts"

const input = (root: HTMLElement) => HtmlLocator.getByRole(root, "combobox", { name: "Tag" })

export const AutocompleteLoom = Loom.make({
  title: "Autocomplete",
  args: {
    label: "Tag",
    placeholder: "Type a tag",
    value: "",
    open: false,
    disabled: false,
    items: [
      { value: "effect", label: "effect" },
      { value: "schema", label: "schema" },
      { value: "stream", label: "stream" },
      { value: "layer", label: "layer" },
      { value: "fiber", label: "fiber" },
      { value: "scope", label: "scope" }
    ]
  },
  render: (h, args) =>
    Autocomplete(h, {
      ...args,
      onOpenChange: ({ open }) => ({ open }),
      onUpdate: ({ value }) => ({ value })
    }),

  scenarios: {
    "types a tag": [(root: HTMLElement) => HtmlLocator.type(input(root), "sc")],

    "picks a suggestion with the keyboard": [
      (root: HTMLElement) => HtmlLocator.type(input(root), "s"),
      (root: HTMLElement) => HtmlLocator.keydown(input(root), "ArrowDown"),
      (root: HTMLElement) => HtmlLocator.keydown(input(root), "Enter")
    ],

    "picks a suggestion with a click": {
      args: { open: true, value: "s" },
      steps: [
        (root: HTMLElement) =>
          HtmlLocator.click(HtmlLocator.getByRole(root, "option", { name: "stream", hidden: true }))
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

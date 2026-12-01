import * as Loom from "@weft/loom/Loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { Combobox } from "./combobox.component.ts"

const input = (root: HTMLElement) => HtmlLocator.getByRole(root, "combobox", { name: "Fruit" })

export const ComboboxLoom = Loom.make({
  title: "Combobox",
  args: {
    label: "Fruit",
    placeholder: "Search fruit",
    value: null,
    inputValue: "",
    open: false,
    disabled: false,
    items: [
      { value: "apple", label: "Apple" },
      { value: "banana", label: "Banana" },
      { value: "cherry", label: "Cherry" },
      { value: "grape", label: "Grape" },
      { value: "mango", label: "Mango" },
      { value: "pear", label: "Pear" }
    ]
  },
  render: (h, args) =>
    Combobox(h, {
      ...args,
      onOpenChange: ({ open }) => ({ open }),
      onPick: ({ value }) => ({ value }),
      onInput: ({ inputValue }) => ({ inputValue })
    }),

  scenarios: {
    "types to filter": [(root: HTMLElement) => HtmlLocator.type(input(root), "an")],

    "picks with the keyboard": [
      (root: HTMLElement) => HtmlLocator.type(input(root), "ap"),
      (root: HTMLElement) => HtmlLocator.keydown(input(root), "ArrowDown"),
      (root: HTMLElement) => HtmlLocator.keydown(input(root), "Enter")
    ],

    "opens from the button": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Open popup" }))
    ],

    "picks pear": {
      args: { open: true },
      steps: [
        (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "option", { name: "Pear", hidden: true }))
      ]
    },

    "click while disabled": {
      args: { disabled: true },
      quiet: true,
      steps: [(root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Open popup" }))]
    }
  }
})

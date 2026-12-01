import * as Loom from "@weft/loom/Loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { Input } from "./input.component.ts"

export const InputLoom = Loom.make({
  title: "Input",
  args: {
    value: "",
    label: "Search",
    placeholder: "Search…",
    size: "2",
    disabled: false
  },
  render: (h, args) => Input(h, { ...args, onUpdate: ({ value }) => ({ value }) }),

  scenarios: {
    "types a search": [
      (root: HTMLElement) => HtmlLocator.type(HtmlLocator.getByRole(root, "textbox", { name: "Search" }), "weft")
    ],

    "types, then clears": [
      (root: HTMLElement) =>
        HtmlLocator.type(HtmlLocator.getByRole(root, "textbox", { name: "Search" }), "number field"),
      (root: HTMLElement) => HtmlLocator.type(HtmlLocator.getByRole(root, "textbox", { name: "Search" }), "")
    ]
  }
})

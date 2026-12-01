import * as Loom from "@weft/loom/Loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { Input } from "./input.component.ts"

const search = (value: string) => (root: HTMLElement) =>
  HtmlLocator.type(HtmlLocator.getByRole(root, "textbox", { name: "Search" }), value)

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
    "types a search": [search("weft")],

    "types, then clears": [search("number field"), search("")]
  }
})

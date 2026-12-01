import * as LoomReact from "@weft/loom/loom-react"
import { HtmlLocator } from "@effect/ui/html/testing"
import { InputReact } from "./input-react.component.tsx"

export const InputReactLoom = LoomReact.make({
  title: "Input",
  args: {
    value: "",
    label: "Search",
    placeholder: "Search…",
    size: "2" as const,
    disabled: false
  },
  render: (args, update) => (
    <InputReact
      value={args.value}
      label={args.label}
      placeholder={args.placeholder}
      size={args.size}
      disabled={args.disabled}
      onValueChange={(value) => update({ value })}
    />
  ),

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

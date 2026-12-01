import * as LoomReact from "@weft/loom/loom-react"
import { HtmlLocator } from "@effect/ui/html/testing"
import { DateFieldReact } from "./date-field-react.component.tsx"

export const DateFieldReactLoom = LoomReact.make({
  title: "Date Field",
  args: { label: "Event date", value: null as string | null, locale: "en-US", disabled: false },
  render: (args, update) => (
    <DateFieldReact
      label={args.label}
      value={args.value}
      locale={args.locale}
      disabled={args.disabled}
      onInputValueChange={() => update({})}
      onInvalid={() => update({})}
      onValueChange={(value) => update({ value })}
    />
  ),

  scenarios: {
    "types a date": [
      (root: HTMLElement) =>
        HtmlLocator.type(HtmlLocator.getByRole(root, "textbox", { name: "Event date" }), "11/20/2026"),
      (root: HTMLElement) =>
        HtmlLocator.keydown(HtmlLocator.getByRole(root, "textbox", { name: "Event date" }), "Enter")
    ],

    "clears the date": {
      args: { value: "2026-11-12" },
      steps: [
        (root: HTMLElement) => HtmlLocator.type(HtmlLocator.getByRole(root, "textbox", { name: "Event date" }), ""),
        (root: HTMLElement) =>
          HtmlLocator.keydown(HtmlLocator.getByRole(root, "textbox", { name: "Event date" }), "Enter")
      ]
    },

    "types a date that does not exist": [
      (root: HTMLElement) =>
        HtmlLocator.type(HtmlLocator.getByRole(root, "textbox", { name: "Event date" }), "02/30/2026"),
      (root: HTMLElement) =>
        HtmlLocator.keydown(HtmlLocator.getByRole(root, "textbox", { name: "Event date" }), "Enter")
    ]
  }
})

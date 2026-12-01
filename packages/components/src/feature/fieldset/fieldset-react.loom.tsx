import * as LoomReact from "@weft/loom/loom-react"
import { HtmlLocator } from "@effect/ui/html/testing"
import { FieldsetReact } from "./fieldset-react.component.tsx"

export const FieldsetReactLoom = LoomReact.make({
  title: "Fieldset",
  args: {
    legend: "Billing details",
    company: "Acme",
    disabled: false,
    saves: 0
  },
  render: (args, update) => (
    <FieldsetReact legend={args.legend} disabled={args.disabled}>
      <input aria-label="Company" value={args.company} onChange={(event) => update({ company: event.target.value })} />
      <button type="button" onClick={() => update({ saves: args.saves + 1 })}>
        Save
      </button>
    </FieldsetReact>
  ),

  scenarios: {
    "types a company": [
      (root: HTMLElement) => HtmlLocator.type(HtmlLocator.getByRole(root, "textbox", { name: "Company" }), "Weft Ltd")
    ],

    "presses save": [(root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Save" }))],

    "press save while disabled": {
      args: { disabled: true },
      quiet: true,
      steps: [(root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Save" }))]
    }
  }
})

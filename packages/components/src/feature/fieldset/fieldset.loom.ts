import * as Loom from "@weft/loom/loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { Fieldset } from "./fieldset.component.ts"

export const FieldsetLoom = Loom.make({
  title: "Fieldset",
  args: {
    legend: "Billing details",
    company: "Acme",
    disabled: false,
    saves: 0
  },
  render: (h, args) =>
    Fieldset(h, {
      legend: args.legend,
      disabled: args.disabled,
      children: [
        h.input
          .attr("aria-label", "Company")
          .value(args.company)
          .on("input", ({ value }) => ({ company: value })),
        h.button
          .attr("type", "button")
          .on("click", { saves: args.saves + 1 })
          .children("Save")
      ]
    }),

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

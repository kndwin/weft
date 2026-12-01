import * as Loom from "@weft/loom/loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { NumberField } from "./number-field.component.ts"

export const NumberFieldLoom = Loom.make({
  title: "Number Field",
  args: {
    label: "Quantity",
    value: 2,
    min: 0,
    max: 99,
    step: 1,
    disabled: false
  },
  render: (h, args) => NumberField(h, { ...args, onUpdate: ({ value }) => ({ value }) }),

  scenarios: {
    "steps up with the keyboard": [
      (root: HTMLElement) => {
        const input = HtmlLocator.getByRole(root, "textbox", { name: "Quantity" })
        input.focus()
        HtmlLocator.keydown(input, "ArrowUp")
      }
    ],

    "types a quantity, then leaves": [
      (root: HTMLElement) => {
        const input = HtmlLocator.getByRole(root, "textbox", { name: "Quantity" })
        input.focus()
        HtmlLocator.type(input, "12")
      },
      (root: HTMLElement) => HtmlLocator.getByRole(root, "textbox", { name: "Quantity" }).blur()
    ],

    "focuses, then presses increase": [
      (root: HTMLElement) => {
        HtmlLocator.getByRole(root, "textbox", { name: "Quantity" }).focus()
        HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Increase" }))
      }
    ],

    "stops at the maximum": {
      args: { value: 99 },
      steps: [
        (root: HTMLElement) => {
          const input = HtmlLocator.getByRole(root, "textbox", { name: "Quantity" })
          input.focus()
          HtmlLocator.keydown(input, "ArrowUp")
        }
      ]
    },

    "press increase while disabled": {
      args: { disabled: true },
      quiet: true,
      steps: [(root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Increase" }))]
    }
  }
})

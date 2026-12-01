import * as Loom from "@weft/loom/Loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { NumberField } from "./number-field.component.ts"

const control = (root: HTMLElement) => HtmlLocator.getByRole(root, "textbox", { name: "Quantity" })

const press = (key: string) => (root: HTMLElement) => {
  const input = control(root)
  input.focus()
  HtmlLocator.keydown(input, key)
}

const increase = (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Increase" }))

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
    "steps up with the keyboard": [press("ArrowUp")],

    "types a quantity, then leaves": [
      (root: HTMLElement) => {
        const input = control(root)
        input.focus()
        HtmlLocator.type(input, "12")
      },
      (root: HTMLElement) => control(root).blur()
    ],

    "focuses, then presses increase": [
      (root: HTMLElement) => {
        control(root).focus()
        increase(root)
      }
    ],

    "stops at the maximum": { args: { value: 99 }, steps: [press("ArrowUp")] },

    "press increase while disabled": { args: { disabled: true }, quiet: true, steps: [increase] }
  }
})

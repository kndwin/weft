import * as LoomReact from "@weft/loom/loom-react"
import { HtmlLocator } from "@effect/ui/html/testing"
import { NumberFieldReact } from "./number-field-react.component.tsx"

export const NumberFieldReactLoom = LoomReact.make({
  title: "Number Field",
  args: {
    label: "Quantity",
    value: 2 as number | null,
    min: 0,
    max: 99,
    step: 1,
    disabled: false,
    focused: false
  },
  render: (args, update) => (
    <NumberFieldReact
      label={args.label}
      value={args.value}
      min={args.min}
      max={args.max}
      step={args.step}
      disabled={args.disabled}
      onValueChange={(value) => update({ value })}
      onFocus={() => update({ focused: true })}
      onBlur={() => update({ focused: false })}
    />
  ),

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

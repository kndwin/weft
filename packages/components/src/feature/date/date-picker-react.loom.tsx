import * as LoomReact from "@weft/loom/loom-react"
import { HtmlLocator } from "@effect/ui/html/testing"
import { DatePickerReact } from "./date-picker-react.component.tsx"

export const DatePickerReactLoom = LoomReact.make({
  title: "Date Picker",
  args: {
    label: "Departure",
    value: null as string | null,
    month: "2026-11-01",
    today: "2026-11-29",
    open: false,
    locale: "en-US",
    disabled: false
  },
  render: (args, update) => (
    <DatePickerReact
      label={args.label}
      value={args.value}
      month={args.month}
      today={args.today}
      open={args.open}
      locale={args.locale}
      disabled={args.disabled}
      onOpenChange={(open) => update({ open })}
      onInputValueChange={() => update({})}
      onValueChange={(value) => update({ value })}
      onMonthChange={(month) => update({ month })}
    />
  ),

  scenarios: {
    opens: [
      (root: HTMLElement) =>
        HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Choose date", hidden: true }))
    ],

    "picks a day": {
      args: { open: true },
      steps: [
        (root: HTMLElement) =>
          HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: /November 20, 2026/, hidden: true }))
      ]
    },

    "moves to the next month": {
      args: { open: true },
      steps: [
        (root: HTMLElement) =>
          HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Next month", hidden: true })),
        (root: HTMLElement) =>
          HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Next month", hidden: true }))
      ]
    },

    "types a date": [
      (root: HTMLElement) =>
        HtmlLocator.type(HtmlLocator.getByRole(root, "textbox", { name: "Departure" }), "11/20/2026"),
      (root: HTMLElement) => HtmlLocator.keydown(HtmlLocator.getByRole(root, "textbox", { name: "Departure" }), "Enter")
    ],

    "click while disabled": {
      args: { disabled: true },
      quiet: true,
      steps: [
        (root: HTMLElement) =>
          HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Choose date", hidden: true }))
      ]
    }
  }
})

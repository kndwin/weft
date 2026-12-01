import * as Loom from "@weft/loom/Loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { DateTime, Match } from "effect"
import { DatePicker } from "./date-picker.component.ts"

const dateOf = (value: unknown) =>
  Match.value(value).pipe(
    Match.when(Match.string, (iso) => DateTime.makeUnsafe(iso)),
    Match.orElse(() => null)
  )

const isoOf = (date: DateTime.Utc | null) =>
  Match.value(date).pipe(
    Match.when(null, () => null),
    Match.orElse((day) => DateTime.formatIsoDateUtc(day))
  )

const button = (name: string | RegExp) => (root: HTMLElement) =>
  HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name, hidden: true }))

const input = (root: HTMLElement) => HtmlLocator.getByRole(root, "textbox", { name: "Departure" })

export const DatePickerLoom = Loom.make({
  title: "Date Picker",
  args: {
    label: "Departure",
    value: null,
    month: "2026-11-01",
    today: "2026-11-29",
    open: false,
    locale: "en-US",
    disabled: false
  },
  render: (h, args) =>
    DatePicker(h, {
      label: args.label,
      locale: args.locale,
      disabled: args.disabled,
      open: args.open,
      value: dateOf(args.value),
      month: DateTime.makeUnsafe(args.month),
      today: DateTime.makeUnsafe(args.today),
      onOpenChange: ({ open }) => ({ open }),
      onPick: ({ date }) => ({ value: isoOf(date) }),
      onMonthChange: ({ month }) => ({ month: DateTime.formatIsoDateUtc(month) })
    }),

  scenarios: {
    opens: [button("Choose date")],

    "picks a day": { args: { open: true }, steps: [button(/November 20, 2026/)] },

    "moves to the next month": { args: { open: true }, steps: [button("Next month"), button("Next month")] },

    "types a date": [
      (root: HTMLElement) => HtmlLocator.type(input(root), "11/20/2026"),
      (root: HTMLElement) => HtmlLocator.keydown(input(root), "Enter")
    ],

    "click while disabled": { args: { disabled: true }, quiet: true, steps: [button("Choose date")] }
  }
})

import * as Loom from "@weft/loom/loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { DateTime, Match } from "effect"
import { RangeCalendar } from "./range-calendar.component.ts"

const rangeOf = (value: { readonly start: string; readonly end: string } | null) =>
  Match.value(value).pipe(
    Match.when(null, () => null),
    Match.orElse(({ start, end }) => ({ start: DateTime.makeUnsafe(start), end: DateTime.makeUnsafe(end) }))
  )

export const RangeCalendarLoom = Loom.make({
  title: "Range Calendar",
  args: {
    value: { start: "2026-11-10", end: "2026-11-13" },
    month: "2026-11-01",
    today: "2026-11-29",
    locale: "en-US",
    disabled: false
  },
  render: (h, args) =>
    RangeCalendar(h, {
      locale: args.locale,
      disabled: args.disabled,
      value: rangeOf(args.value),
      month: DateTime.makeUnsafe(args.month),
      today: DateTime.makeUnsafe(args.today),
      onPick: ({ start, end }) => ({
        value: { start: DateTime.formatIsoDateUtc(start), end: DateTime.formatIsoDateUtc(end) }
      }),
      onMonthChange: ({ month }) => ({ month: DateTime.formatIsoDateUtc(month) })
    }),

  scenarios: {
    "selects a range": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: /November 16, 2026/ })),
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: /November 21, 2026/ }))
    ],

    "selects a range backwards": {
      args: { value: null },
      steps: [
        (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: /November 21, 2026/ })),
        (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: /November 16, 2026/ }))
      ]
    },

    "selects a range across months": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: /November 27, 2026/ })),
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Next month" })),
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: /December 3, 2026/ }))
    ],

    "click while disabled": {
      args: { disabled: true },
      quiet: true,
      steps: [
        (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: /November 16, 2026/ })),
        (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Next month" }))
      ]
    }
  }
})

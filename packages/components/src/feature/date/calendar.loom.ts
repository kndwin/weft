import * as Loom from "@weft/loom/loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { DateTime, Match } from "effect"
import { Calendar } from "./calendar.component.ts"

const dateOf = (value: unknown) =>
  Match.value(value).pipe(
    Match.when(Match.string, (iso) => DateTime.makeUnsafe(iso)),
    Match.orElse(() => null)
  )

export const CalendarLoom = Loom.make({
  title: "Calendar",
  args: { value: null, month: "2026-11-01", today: "2026-11-29", locale: "en-US", disabled: false },
  render: (h, args) =>
    Calendar(h, {
      locale: args.locale,
      disabled: args.disabled,
      value: dateOf(args.value),
      month: DateTime.makeUnsafe(args.month),
      today: DateTime.makeUnsafe(args.today),
      onPick: ({ date }) => ({ value: DateTime.formatIsoDateUtc(date) }),
      onMonthChange: ({ month }) => ({ month: DateTime.formatIsoDateUtc(month) })
    }),

  scenarios: {
    "picks a day": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: /November 12, 2026/ }))
    ],

    "picks one day then another": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: /November 12, 2026/ })),
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: /November 20, 2026/ }))
    ],

    "moves to the next month and back": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Next month" })),
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Next month" })),
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Previous month" }))
    ],

    "moves with the keyboard": {
      args: { value: "2026-11-12" },
      steps: [
        (root: HTMLElement) =>
          HtmlLocator.keydown(HtmlLocator.getByRole(root, "button", { name: /November 12, 2026/ }), "ArrowRight")
      ]
    },

    "click while disabled": {
      args: { disabled: true },
      quiet: true,
      steps: [
        (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: /November 12, 2026/ })),
        (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Next month" }))
      ]
    }
  }
})

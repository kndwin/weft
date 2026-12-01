import * as LoomReact from "@weft/loom/loom-react"
import { HtmlLocator } from "@effect/ui/html/testing"
import { CalendarReact } from "./calendar-react.component.tsx"

export const CalendarReactLoom = LoomReact.make({
  title: "Calendar",
  args: {
    value: null as string | null,
    month: "2026-11-01",
    today: "2026-11-29",
    locale: "en-US",
    disabled: false
  },
  render: (args, update) => (
    <CalendarReact
      value={args.value}
      month={args.month}
      today={args.today}
      locale={args.locale}
      disabled={args.disabled}
      onValueChange={(value) => update({ value })}
      onMonthChange={(month) => update({ month })}
    />
  ),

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
      args: { value: "2026-11-30" },
      steps: [
        (root: HTMLElement) =>
          HtmlLocator.keydown(HtmlLocator.getByRole(root, "button", { name: /November 30, 2026/ }), "ArrowRight")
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

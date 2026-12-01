import * as LoomReact from "@weft/loom/loom-react"
import { HtmlLocator } from "@effect/ui/html/testing"
import { RangeCalendarReact } from "./range-calendar-react.component.tsx"

export const RangeCalendarReactLoom = LoomReact.make({
  title: "Range Calendar",
  args: {
    value: { start: "2026-11-10", end: "2026-11-13" } as { readonly start: string; readonly end: string } | null,
    month: "2026-11-01",
    today: "2026-11-29",
    locale: "en-US",
    disabled: false
  },
  render: (args, update) => (
    <RangeCalendarReact
      value={args.value}
      month={args.month}
      today={args.today}
      locale={args.locale}
      disabled={args.disabled}
      onAnchorChange={() => update({})}
      onValueChange={(value) => update({ value })}
      onMonthChange={(month) => update({ month })}
    />
  ),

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

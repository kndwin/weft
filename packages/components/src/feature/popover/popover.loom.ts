import * as Loom from "@weft/loom/Loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { Popover } from "./popover.component.ts"

export const PopoverLoom = Loom.make({
  title: "Popover",
  args: {
    open: false,
    side: "bottom",
    trigger: "View options",
    title: "View",
    description: "Choose how dense the list is.",
    body: "Compact rows fit more on the screen."
  },
  render: (h, args) =>
    Popover(h, {
      key: "popover",
      open: args.open,
      side: args.side,
      trigger: args.trigger,
      title: args.title,
      description: args.description,
      children: [h.p.children(args.body)],
      onOpenChange: ({ open }) => ({ open })
    }),

  scenarios: {
    opens: [(root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "View options" }))],

    "opens then closes with escape": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "View options" })),
      { _tag: "PressedEscape" }
    ],

    "toggles with the trigger": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "View options" })),
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "View options" }))
    ]
  }
})

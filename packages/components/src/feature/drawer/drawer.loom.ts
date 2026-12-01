import * as Loom from "@weft/loom/loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { Drawer } from "./drawer.component.ts"

export const DrawerLoom = Loom.make({
  title: "Drawer",
  args: {
    open: false,
    side: "right",
    trigger: "Open filters",
    title: "Filters",
    description: "Swipe it away, press Escape or use the button.",
    body: "Anything can go here: a form, a list, a cart."
  },
  render: (h, args) =>
    Drawer(h, {
      open: args.open,
      side: args.side,
      trigger: args.trigger,
      title: args.title,
      description: args.description,
      children: [h.p.children(args.body)],
      onOpenChange: ({ open }) => ({ open })
    }),

  scenarios: {
    opens: [(root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Open filters" }))],

    "opens then closes with escape": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Open filters" })),
      { _tag: "PressedEscape" }
    ],

    "closes with the button": {
      args: { open: true },
      steps: [(root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Close" }))]
    },

    "opens from the bottom": {
      args: { side: "bottom" },
      steps: [(root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Open filters" }))]
    }
  }
})

import * as Loom from "@weft/loom/loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { Dialog } from "./dialog.component.ts"

export const DialogLoom = Loom.make({
  title: "Dialog",
  args: {
    open: false,
    size: "2",
    trigger: "Edit profile",
    title: "Edit profile",
    description: "Changes show on your public page.",
    body: "Your name and photo are shown next to everything you post."
  },
  render: (h, args) =>
    Dialog(h, {
      open: args.open,
      size: args.size,
      trigger: args.trigger,
      title: args.title,
      description: args.description,
      children: [h.p.children(args.body)],
      onOpenChange: ({ open }) => ({ open })
    }),

  scenarios: {
    opens: [(root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Edit profile" }))],

    "opens then closes with escape": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Edit profile" })),
      { _tag: "PressedEscape" }
    ],

    "closes with the close button": {
      args: { open: true },
      steps: [(root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Close" }))]
    }
  }
})

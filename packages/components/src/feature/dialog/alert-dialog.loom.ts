import * as Loom from "@weft/loom/Loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { AlertDialog } from "./alert-dialog.component.ts"

export const AlertDialogLoom = Loom.make({
  title: "Alert Dialog",
  args: {
    open: false,
    deleted: false,
    tone: "danger",
    trigger: "Delete project",
    title: "Delete this project?",
    description: "Its pages, history and settings go with it. You can't undo this.",
    confirm: "Delete",
    cancel: "Cancel"
  },
  render: (h, args) =>
    AlertDialog(h, {
      open: args.open,
      tone: args.tone,
      trigger: args.trigger,
      title: args.title,
      description: args.description,
      confirm: args.confirm,
      cancel: args.cancel,
      onOpenChange: ({ open }) => ({ open }),
      onConfirm: { open: false, deleted: true }
    }),

  scenarios: {
    opens: [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Delete project" }))
    ],

    cancels: [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Delete project" })),
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Cancel" }))
    ],

    confirms: [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Delete project" })),
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: /^Delete$/ }))
    ],

    "closes with escape": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Delete project" })),
      { _tag: "PressedEscape" }
    ]
  }
})

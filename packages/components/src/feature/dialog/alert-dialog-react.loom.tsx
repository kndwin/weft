import * as LoomReact from "@weft/loom/loom-react"
import { HtmlLocator } from "@effect/ui/html/testing"
import { useState, type ReactNode } from "react"
import { AlertDialogReact } from "./alert-dialog-react.component.tsx"

const PortalHost = ({ children }: { readonly children: (container: HTMLDivElement | null) => ReactNode }) => {
  const [container, setContainer] = useState<HTMLDivElement | null>(null)
  return <div ref={setContainer}>{children(container)}</div>
}

export const AlertDialogReactLoom = LoomReact.make({
  title: "Alert Dialog",
  args: {
    open: false,
    deleted: false,
    tone: "danger" as "primary" | "danger",
    trigger: "Delete project",
    title: "Delete this project?",
    description: "Its pages, history and settings go with it. You can't undo this.",
    confirm: "Delete",
    cancel: "Cancel"
  },
  render: (args, update) => (
    <PortalHost>
      {(container) => (
        <AlertDialogReact
          container={container}
          open={args.open}
          tone={args.tone}
          trigger={args.trigger}
          title={args.title}
          description={args.description}
          confirm={args.confirm}
          cancel={args.cancel}
          onOpenChange={(open) => update({ open })}
          onConfirm={() => update({ open: false, deleted: true })}
        />
      )}
    </PortalHost>
  ),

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
      (root: HTMLElement) => HtmlLocator.keydown(HtmlLocator.getByRole(root, "alertdialog"), "Escape")
    ]
  }
})

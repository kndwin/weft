import * as LoomReact from "@weft/loom/loom-react"
import { HtmlLocator } from "@effect/ui/html/testing"
import { useState, type ReactNode } from "react"
import { DialogReact } from "./dialog-react.component.tsx"

const PortalHost = ({ children }: { readonly children: (container: HTMLDivElement | null) => ReactNode }) => {
  const [container, setContainer] = useState<HTMLDivElement | null>(null)
  return <div ref={setContainer}>{children(container)}</div>
}

export const DialogReactLoom = LoomReact.make({
  title: "Dialog",
  args: {
    open: false,
    size: "2" as "1" | "2",
    trigger: "Edit profile",
    title: "Edit profile",
    description: "Changes show on your public page.",
    body: "Your name and photo are shown next to everything you post."
  },
  render: (args, update) => (
    <PortalHost>
      {(container) => (
        <DialogReact
          container={container}
          open={args.open}
          size={args.size}
          trigger={args.trigger}
          title={args.title}
          description={args.description}
          onOpenChange={(open) => update({ open })}
        >
          <p>{args.body}</p>
        </DialogReact>
      )}
    </PortalHost>
  ),

  scenarios: {
    opens: [(root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Edit profile" }))],

    "opens then closes with escape": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Edit profile" })),
      (root: HTMLElement) => HtmlLocator.keydown(HtmlLocator.getByRole(root, "dialog"), "Escape")
    ],

    "closes with the close button": {
      args: { open: true },
      steps: [(root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Close" }))]
    }
  }
})

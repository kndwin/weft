import * as LoomReact from "@weft/loom/loom-react"
import { HtmlLocator } from "@effect/ui/html/testing"
import { useState, type ReactNode } from "react"
import { PopoverReact } from "./popover-react.component.tsx"

const PortalHost = ({ children }: { readonly children: (container: HTMLDivElement | null) => ReactNode }) => {
  const [container, setContainer] = useState<HTMLDivElement | null>(null)
  return <div ref={setContainer}>{children(container)}</div>
}

export const PopoverReactLoom = LoomReact.make({
  title: "Popover",
  args: {
    open: false,
    side: "bottom" as "top" | "bottom" | "left" | "right",
    trigger: "View options",
    title: "View",
    description: "Choose how dense the list is.",
    body: "Compact rows fit more on the screen."
  },
  render: (args, update) => (
    <PortalHost>
      {(container) => (
        <PopoverReact
          container={container}
          open={args.open}
          side={args.side}
          trigger={args.trigger}
          title={args.title}
          description={args.description}
          onOpenChange={(open) => update({ open })}
        >
          <p>{args.body}</p>
        </PopoverReact>
      )}
    </PortalHost>
  ),

  scenarios: {
    opens: [(root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "View options" }))],

    "opens then closes with escape": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "View options" })),
      (root: HTMLElement) => HtmlLocator.keydown(HtmlLocator.getByRole(root, "dialog"), "Escape")
    ],

    "toggles with the trigger": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "View options" })),
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "View options" }))
    ]
  }
})

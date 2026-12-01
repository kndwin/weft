import * as LoomReact from "@weft/loom/loom-react"
import { HtmlLocator } from "@effect/ui/html/testing"
import { useState, type ReactNode } from "react"
import { DrawerReact } from "./drawer-react.component.tsx"

const PortalHost = ({ children }: { readonly children: (container: HTMLDivElement | null) => ReactNode }) => {
  const [container, setContainer] = useState<HTMLDivElement | null>(null)
  return <div ref={setContainer}>{children(container)}</div>
}

export const DrawerReactLoom = LoomReact.make({
  title: "Drawer",
  args: {
    open: false,
    side: "right" as "right" | "left" | "bottom",
    trigger: "Open filters",
    title: "Filters",
    description: "Swipe it away, press Escape or use the button.",
    body: "Anything can go here: a form, a list, a cart."
  },
  render: (args, update) => (
    <PortalHost>
      {(container) => (
        <DrawerReact
          container={container}
          open={args.open}
          side={args.side}
          trigger={args.trigger}
          title={args.title}
          description={args.description}
          onOpenChange={(open) => update({ open })}
        >
          <p>{args.body}</p>
        </DrawerReact>
      )}
    </PortalHost>
  ),

  scenarios: {
    opens: [(root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Open filters" }))],

    "opens then closes with escape": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Open filters" })),
      (root: HTMLElement) => HtmlLocator.keydown(HtmlLocator.getByRole(root, "dialog"), "Escape")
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

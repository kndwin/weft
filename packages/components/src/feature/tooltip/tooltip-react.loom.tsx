import * as LoomReact from "@weft/loom/loom-react"
import { HtmlLocator } from "@effect/ui/html/testing"
import { useState, type ReactNode } from "react"
import { TooltipReact } from "./tooltip-react.component.tsx"

const PortalHost = ({ children }: { readonly children: (container: HTMLDivElement | null) => ReactNode }) => {
  const [container, setContainer] = useState<HTMLDivElement | null>(null)
  return <div ref={setContainer}>{children(container)}</div>
}

export const TooltipReactLoom = LoomReact.make({
  title: "Tooltip",
  args: {
    open: false,
    side: "top" as "top" | "bottom" | "left" | "right",
    label: "Undo",
    trigger: "↶",
    content: "Undo"
  },
  render: (args, update) => (
    <PortalHost>
      {(container) => (
        <TooltipReact
          container={container}
          open={args.open}
          side={args.side}
          label={args.label}
          trigger={args.trigger}
          content={args.content}
          onOpenChange={(open) => update({ open })}
        />
      )}
    </PortalHost>
  ),

  scenarios: {
    "shows on focus": [(root: HTMLElement) => HtmlLocator.getByRole(root, "button", { name: "Undo" }).focus()],

    "shows on focus, hides with escape": [
      (root: HTMLElement) => HtmlLocator.getByRole(root, "button", { name: "Undo" }).focus(),
      (root: HTMLElement) => HtmlLocator.keydown(HtmlLocator.getByRole(root, "button", { name: "Undo" }), "Escape")
    ],

    "shows on hover": [
      (root: HTMLElement) =>
        [
          new PointerEvent("pointerover", { bubbles: true, pointerType: "mouse" }),
          new MouseEvent("mouseenter", { bubbles: false }),
          new MouseEvent("mousemove", { bubbles: true })
        ].forEach((event) => HtmlLocator.getByRole(root, "button", { name: "Undo" }).dispatchEvent(event))
    ],

    "focuses the trigger": [(root: HTMLElement) => HtmlLocator.getByRole(root, "button", { name: "Undo" }).focus()]
  }
})

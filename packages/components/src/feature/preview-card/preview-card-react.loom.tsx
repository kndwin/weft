import * as LoomReact from "@weft/loom/loom-react"
import { HtmlLocator } from "@effect/ui/html/testing"
import { useState, type ReactNode } from "react"
import { PreviewCardReact } from "./preview-card-react.component.tsx"

const PortalHost = ({ children }: { readonly children: (container: HTMLDivElement | null) => ReactNode }) => {
  const [container, setContainer] = useState<HTMLDivElement | null>(null)
  return <div ref={setContainer}>{children(container)}</div>
}

export const PreviewCardReactLoom = LoomReact.make({
  title: "Preview Card",
  args: {
    open: false,
    side: "bottom" as "top" | "bottom" | "left" | "right",
    trigger: "token contract",
    href: "#tokens",
    heading: "Token contract",
    text: "Typed CSS variables every theme fills in and every style reads."
  },
  render: (args, update) => (
    <PortalHost>
      {(container) => (
        <PreviewCardReact
          container={container}
          open={args.open}
          side={args.side}
          trigger={args.trigger}
          href={args.href}
          onOpenChange={(open) => update({ open })}
        >
          <strong>{args.heading}</strong>
          <p>{args.text}</p>
        </PreviewCardReact>
      )}
    </PortalHost>
  ),

  scenarios: {
    "opens on hover": [
      (root: HTMLElement) =>
        HtmlLocator.getByRole(root, "link", { name: "token contract" }).dispatchEvent(
          new MouseEvent("mouseenter", { clientX: 10, clientY: 10 })
        )
    ],

    "opens on focus": [(root: HTMLElement) => HtmlLocator.getByRole(root, "link", { name: "token contract" }).focus()],

    "closes with escape": {
      args: { open: true },
      steps: [
        (root: HTMLElement) =>
          HtmlLocator.keydown(HtmlLocator.getByRole(root, "link", { name: "token contract" }), "Escape")
      ]
    }
  }
})

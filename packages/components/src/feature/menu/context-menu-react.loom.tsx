import * as LoomReact from "@weft/loom/loom-react"
import { HtmlLocator } from "@effect/ui/html/testing"
import { useState, type ReactNode } from "react"
import { ContextMenuReact } from "./context-menu-react.component.tsx"
import type { MenuItem } from "./menu.schema.ts"

const PortalHost = ({ children }: { readonly children: (container: HTMLDivElement | null) => ReactNode }) => {
  const [container, setContainer] = useState<HTMLDivElement | null>(null)
  return <div ref={setContainer}>{children(container)}</div>
}

const items: ReadonlyArray<MenuItem | "separator"> = [
  { value: "open", label: "Open" },
  { value: "rename", label: "Rename" },
  "separator",
  { value: "delete", label: "Delete", danger: true }
]

export const ContextMenuReactLoom = LoomReact.make({
  title: "Context Menu",
  args: { children: "Right-click report.pdf", open: false, picked: "nothing", items },
  render: (args, update) => (
    <PortalHost>
      {(container) => (
        <ContextMenuReact
          container={container}
          open={args.open}
          items={args.items}
          onOpenChange={(open) => update({ open })}
          onPick={(value) => update({ picked: value })}
        >
          {args.children}
        </ContextMenuReact>
      )}
    </PortalHost>
  ),

  scenarios: {
    "opens on right click": [
      (root: HTMLElement) =>
        root
          .querySelectorAll("[data-menu-context]")
          .forEach((area) =>
            area.dispatchEvent(
              new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: 40, clientY: 20 })
            )
          )
    ],

    "picks rename": [
      (root: HTMLElement) =>
        root
          .querySelectorAll("[data-menu-context]")
          .forEach((area) =>
            area.dispatchEvent(
              new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: 40, clientY: 20 })
            )
          ),
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "menuitem", { name: "Rename" }))
    ],

    "opens with the keyboard": [
      (root: HTMLElement) =>
        root
          .querySelectorAll("[data-menu-context]")
          .forEach((area) => HtmlLocator.keydown(area, "F10", { shift: true }))
    ]
  }
})

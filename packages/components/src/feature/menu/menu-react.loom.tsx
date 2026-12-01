import * as LoomReact from "@weft/loom/loom-react"
import { HtmlLocator } from "@effect/ui/html/testing"
import { useState, type ReactNode } from "react"
import { MenuReact } from "./menu-react.component.tsx"
import type { MenuItem } from "./menu.schema.ts"

const PortalHost = ({ children }: { readonly children: (container: HTMLDivElement | null) => ReactNode }) => {
  const [container, setContainer] = useState<HTMLDivElement | null>(null)
  return <div ref={setContainer}>{children(container)}</div>
}

const items: ReadonlyArray<MenuItem | "separator"> = [
  { value: "rename", label: "Rename" },
  { value: "duplicate", label: "Duplicate" },
  { value: "archive", label: "Archive", disabled: true },
  "separator",
  { value: "delete", label: "Delete", danger: true }
]

export const MenuReactLoom = LoomReact.make({
  title: "Menu",
  args: { trigger: "Actions", open: false, picked: "nothing", items },
  render: (args, update) => (
    <PortalHost>
      {(container) => (
        <MenuReact
          container={container}
          trigger={args.trigger}
          open={args.open}
          items={args.items}
          onOpenChange={(open) => update({ open })}
          onPick={(value) => update({ picked: value })}
        />
      )}
    </PortalHost>
  ),

  scenarios: {
    opens: [(root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: /Actions/ }))],

    "picks rename": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: /Actions/ })),
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "menuitem", { name: "Rename" }))
    ],

    "opens with the keyboard": [
      (root: HTMLElement) =>
        HtmlLocator.keydown(HtmlLocator.getByRole(root, "button", { name: /Actions/ }), "ArrowDown")
    ],

    "opens then escapes": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: /Actions/ })),
      (root: HTMLElement) => HtmlLocator.keydown(HtmlLocator.getByRole(root, "menu"), "Escape")
    ]
  }
})

import * as LoomReact from "@weft/loom/loom-react"
import { HtmlLocator } from "@effect/ui/html/testing"
import { Match } from "effect"
import { useState, type ReactNode } from "react"
import { MenubarReact } from "./menubar-react.component.tsx"
import type { MenuItem } from "./menu.schema.ts"

const PortalHost = ({ children }: { readonly children: (container: HTMLDivElement | null) => ReactNode }) => {
  const [container, setContainer] = useState<HTMLDivElement | null>(null)
  return <div ref={setContainer}>{children(container)}</div>
}

const menus: ReadonlyArray<{ readonly name: string; readonly items: ReadonlyArray<MenuItem | "separator"> }> = [
  {
    name: "File",
    items: [
      { value: "new", label: "New" },
      { value: "open", label: "Open…" },
      "separator",
      { value: "save", label: "Save" }
    ]
  },
  {
    name: "Edit",
    items: [
      { value: "undo", label: "Undo" },
      { value: "redo", label: "Redo" }
    ]
  },
  {
    name: "View",
    items: [
      { value: "zoom-in", label: "Zoom in" },
      { value: "zoom-out", label: "Zoom out" }
    ]
  }
]

export const MenubarReactLoom = LoomReact.make({
  title: "Menubar",
  args: { label: "Editor", open: null as string | null, picked: "nothing", menus },
  render: (args, update) => (
    <PortalHost>
      {(container) => (
        <MenubarReact
          container={container}
          label={args.label}
          menus={args.menus}
          open={args.open}
          onOpenChange={(menu, open) =>
            Match.value(open).pipe(
              Match.when(true, () => update({ open: menu })),
              Match.orElse(() =>
                Match.value(args.open === menu).pipe(
                  Match.when(true, () => update({ open: null })),
                  Match.orElse(() => undefined)
                )
              )
            )
          }
          onPick={(menu, value) => update({ picked: `${menu} → ${value}` })}
        />
      )}
    </PortalHost>
  ),

  scenarios: {
    "opens file": [(root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "menuitem", { name: "File" }))],

    "picks save": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "menuitem", { name: "File" })),
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "menuitem", { name: "Save" }))
    ],

    "moves along with arrow keys": [
      (root: HTMLElement) =>
        HtmlLocator.keydown(HtmlLocator.getByRole(root, "menuitem", { name: "File" }), "ArrowDown"),
      (root: HTMLElement) => HtmlLocator.keydown(HtmlLocator.getByRole(root, "menu"), "ArrowRight")
    ]
  }
})

import * as Loom from "@weft/loom/loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { ContextMenu } from "./context-menu.component.ts"

export const ContextMenuLoom = Loom.make({
  title: "Context Menu",
  args: {
    children: "Right-click report.pdf",
    open: false,
    picked: "nothing",
    items: [
      { value: "open", label: "Open" },
      { value: "rename", label: "Rename" },
      "separator",
      { value: "delete", label: "Delete", danger: true }
    ]
  },
  render: (h, args) =>
    ContextMenu(h, {
      ...args,
      onOpenChange: ({ open }) => ({ open }),
      onPick: ({ value }) => ({ picked: value })
    }),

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

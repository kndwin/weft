import * as Loom from "@weft/loom/Loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { Menu } from "./menu.component.ts"

const trigger = (root: HTMLElement) => HtmlLocator.getByRole(root, "button", { name: /Actions/ })

export const MenuLoom = Loom.make({
  title: "Menu",
  args: {
    trigger: "Actions",
    open: false,
    picked: "nothing",
    items: [
      { value: "rename", label: "Rename" },
      { value: "duplicate", label: "Duplicate" },
      { value: "archive", label: "Archive", disabled: true },
      "separator",
      { value: "delete", label: "Delete", danger: true }
    ]
  },
  render: (h, args) =>
    Menu(h, {
      ...args,
      onOpenChange: ({ open }) => ({ open }),
      onPick: ({ value }) => ({ picked: value })
    }),

  scenarios: {
    opens: [(root: HTMLElement) => HtmlLocator.click(trigger(root))],

    "picks rename": [
      (root: HTMLElement) => HtmlLocator.click(trigger(root)),
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "menuitem", { name: "Rename" }))
    ],

    "opens with the keyboard": [(root: HTMLElement) => HtmlLocator.keydown(trigger(root), "ArrowDown")],

    "opens then escapes": [
      (root: HTMLElement) => HtmlLocator.click(trigger(root)),
      (root: HTMLElement) => HtmlLocator.keydown(HtmlLocator.getByRole(root, "menu"), "Escape")
    ]
  }
})

import * as Loom from "@weft/loom/loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { Match } from "effect"
import { Menubar } from "./menubar.component.ts"

export const MenubarLoom = Loom.make({
  title: "Menubar",
  args: {
    label: "Editor",
    open: null,
    picked: "nothing",
    menus: [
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
  },
  render: (h, args) =>
    Menubar(h, {
      ...args,
      onOpenChange: ({ menu, open }) =>
        Match.value(open).pipe(
          Match.when(true, () => ({ open: menu })),
          Match.orElse(() =>
            Match.value(args.open === menu).pipe(
              Match.when(true, () => ({ open: null })),
              Match.orElse(() => undefined)
            )
          )
        ),
      onPick: ({ menu, value }) => ({ picked: `${menu} → ${value}` })
    }),

  scenarios: {
    "opens file": [(root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "menuitem", { name: "File" }))],

    "picks save": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "menuitem", { name: "File" })),
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "menuitem", { name: "Save" }))
    ],

    "moves along with arrow keys": [
      (root: HTMLElement) =>
        HtmlLocator.keydown(HtmlLocator.getByRole(root, "menuitem", { name: "File" }), "ArrowRight"),
      (root: HTMLElement) =>
        HtmlLocator.keydown(HtmlLocator.getByRole(root, "menuitem", { name: "Edit" }), "ArrowRight")
    ]
  }
})

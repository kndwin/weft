import * as Loom from "@weft/loom/Loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { SortableList } from "./sortable-list.component.ts"

const handle = (root: HTMLElement) =>
  HtmlLocator.getByRole(root, "button", { name: "Reorder Design the token contract" })

export const SortableListLoom = Loom.make({
  title: "Sortable List",
  args: {
    label: "Tasks",
    orientation: "vertical",
    disabled: false,
    stacked: false,
    items: [
      { id: "design", label: "Design the token contract" },
      { id: "theme", label: "Write the shadcn theme" },
      { id: "docs", label: "Document every component" },
      { id: "ship", label: "Ship it" }
    ]
  },
  render: (h, args) =>
    SortableList(h, {
      ...args,
      onReorder: ({ from, to }) => {
        const items = [...args.items]
        items.splice(to, 0, ...items.splice(from, 1))
        return { items }
      }
    }),

  scenarios: {
    "moves the first task down": [
      { _tag: "ClickedHandle", id: "design" },
      { _tag: "PressedKey", key: "ArrowDown" },
      { _tag: "ClickedHandle", id: "design" }
    ],

    "moves with the keyboard": [
      (root: HTMLElement) => HtmlLocator.click(handle(root)),
      (root: HTMLElement) => HtmlLocator.keydown(handle(root), "ArrowDown"),
      (root: HTMLElement) => HtmlLocator.keydown(handle(root), "ArrowDown"),
      (root: HTMLElement) => HtmlLocator.click(handle(root))
    ],

    "picks up, then cancels with Escape": [
      (root: HTMLElement) => HtmlLocator.click(handle(root)),
      (root: HTMLElement) => HtmlLocator.keydown(handle(root), "Escape")
    ],

    "click while disabled": {
      args: { disabled: true },
      quiet: true,
      steps: [(root: HTMLElement) => HtmlLocator.click(handle(root))]
    }
  }
})

import * as LoomReact from "@weft/loom/loom-react"
import { HtmlLocator } from "@effect/ui/html/testing"
import { SortableListReact } from "./sortable-list-react.component.tsx"

export const SortableListReactLoom = LoomReact.make({
  title: "Sortable List",
  args: {
    label: "Tasks",
    orientation: "vertical" as "horizontal" | "vertical",
    disabled: false,
    stacked: false,
    items: [
      { id: "design", label: "Design the token contract" },
      { id: "theme", label: "Write the shadcn theme" },
      { id: "docs", label: "Document every component" },
      { id: "ship", label: "Ship it" }
    ]
  },
  render: (args, update) => (
    <SortableListReact
      label={args.label}
      items={args.items}
      orientation={args.orientation}
      disabled={args.disabled}
      stacked={args.stacked}
      onMoveChange={() => update({})}
      onReorder={(from, to) => {
        const items = [...args.items]
        items.splice(to, 0, ...items.splice(from, 1))
        update({ items })
      }}
    />
  ),

  scenarios: {
    "moves the first task down": [
      (root: HTMLElement) =>
        HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Reorder Design the token contract" })),
      (root: HTMLElement) =>
        HtmlLocator.keydown(
          HtmlLocator.getByRole(root, "button", { name: "Reorder Design the token contract" }),
          "ArrowDown"
        ),
      (root: HTMLElement) =>
        HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Reorder Design the token contract" }))
    ],

    "moves with the keyboard": [
      (root: HTMLElement) =>
        HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Reorder Design the token contract" })),
      (root: HTMLElement) =>
        HtmlLocator.keydown(
          HtmlLocator.getByRole(root, "button", { name: "Reorder Design the token contract" }),
          "ArrowDown"
        ),
      (root: HTMLElement) =>
        HtmlLocator.keydown(
          HtmlLocator.getByRole(root, "button", { name: "Reorder Design the token contract" }),
          "ArrowDown"
        ),
      (root: HTMLElement) =>
        HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Reorder Design the token contract" }))
    ],

    "picks up, then cancels with Escape": [
      (root: HTMLElement) =>
        HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Reorder Design the token contract" })),
      (root: HTMLElement) =>
        HtmlLocator.keydown(
          HtmlLocator.getByRole(root, "button", { name: "Reorder Design the token contract" }),
          "Escape"
        )
    ],

    "click while disabled": {
      args: { disabled: true },
      quiet: true,
      steps: [
        (root: HTMLElement) =>
          HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Reorder Design the token contract" }))
      ]
    }
  }
})

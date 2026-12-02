import * as Loom from "@weft/loom/loom"
import { HtmlLocator } from "effect/ui/html/testing"
import { Tooltip } from "./tooltip.component.ts"

export const TooltipLoom = Loom.make({
  title: "Tooltip",
  args: {
    open: false,
    side: "top",
    label: "Undo",
    trigger: "↶",
    content: "Undo"
  },
  render: (h, args) => Tooltip(h, { ...args, onOpenChange: ({ open }) => ({ open }) }),

  scenarios: {
    "shows on focus": [{ _tag: "FocusedTrigger", visible: true }],

    "shows on focus, hides with escape": [{ _tag: "FocusedTrigger", visible: true }, { _tag: "PressedEscape" }],

    "shows on hover": [
      (root: HTMLElement) =>
        HtmlLocator.getByRole(root, "button", { name: "Undo" }).dispatchEvent(
          new PointerEvent("pointerenter", { bubbles: false, pointerType: "mouse" })
        )
    ],

    "focuses the trigger": [(root: HTMLElement) => HtmlLocator.getByRole(root, "button", { name: "Undo" }).focus()]
  }
})

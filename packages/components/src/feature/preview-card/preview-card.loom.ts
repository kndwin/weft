import * as Loom from "@weft/loom/loom"
import { HtmlLocator } from "effect/ui/html/testing"
import { PreviewCard } from "./preview-card.component.ts"

export const PreviewCardLoom = Loom.make({
  title: "Preview Card",
  args: {
    open: false,
    side: "bottom",
    trigger: "token contract",
    href: "#tokens",
    heading: "Token contract",
    text: "Typed CSS variables every theme fills in and every style reads."
  },
  render: (h, args) =>
    PreviewCard(h, {
      open: args.open,
      side: args.side,
      trigger: args.trigger,
      href: args.href,
      children: [h.strong.children(args.heading), h.p.children(args.text)],
      onOpenChange: ({ open }) => ({ open })
    }),

  scenarios: {
    "opens on hover": [
      (root: HTMLElement) =>
        HtmlLocator.getByRole(root, "link", { name: "token contract" }).dispatchEvent(
          new PointerEvent("pointerenter", { clientX: 10, clientY: 10, pointerType: "mouse" })
        )
    ],

    "opens on focus": [(root: HTMLElement) => HtmlLocator.getByRole(root, "link", { name: "token contract" }).focus()],

    "closes with escape": {
      args: { open: true },
      steps: [{ _tag: "PressedEscape" }]
    }
  }
})

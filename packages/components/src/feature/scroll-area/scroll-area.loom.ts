import * as Loom from "@weft/loom/Loom"
import { ScrollArea } from "./scroll-area.component.ts"

export const ScrollAreaLoom = Loom.make({
  title: "Scroll Area",
  args: { label: "Releases", maxHeight: "12rem", bare: false, count: 30 },
  render: (h, args) =>
    ScrollArea(h, {
      label: args.label,
      maxHeight: args.maxHeight,
      bare: args.bare,
      children: Array.from({ length: args.count }, (_, index) =>
        h.p.children(`v0.${args.count - index}.0: fixes and small improvements`)
      )
    }),
  scenarios: {
    "scrolls down": [
      (root: HTMLElement) => root.querySelector<HTMLElement>('[aria-label="Releases"]')?.scrollTo({ top: 240 })
    ],
    "scrolls to the end and back": [
      (root: HTMLElement) => root.querySelector<HTMLElement>('[aria-label="Releases"]')?.scrollTo({ top: 100000 }),
      (root: HTMLElement) => root.querySelector<HTMLElement>('[aria-label="Releases"]')?.scrollTo({ top: 0 })
    ]
  }
})

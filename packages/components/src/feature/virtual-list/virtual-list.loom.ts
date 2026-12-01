import * as Loom from "@weft/loom/Loom"
import { VirtualList } from "./virtual-list.component.ts"

const scrollTo = (top: number) => (root: HTMLElement) =>
  root.querySelector<HTMLElement>('[aria-label="Rows"]')?.scrollTo({ top })

export const VirtualListLoom = Loom.make({
  title: "Virtual List",
  args: { label: "Rows", count: 10000, itemSize: 36, initialCount: 20 },
  render: (h, args) =>
    VirtualList(h, {
      ...args,
      onItem: ({ index }) => h.span.children(`Row ${index + 1}`)
    }),
  scenarios: {
    "scrolls to row 500": [scrollTo(36 * 499)],
    "scrolls down and back": [scrollTo(36 * 200), scrollTo(0)]
  }
})

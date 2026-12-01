import * as LoomReact from "@weft/loom/loom-react"
import { VirtualListReact } from "./virtual-list-react.component.tsx"

export const VirtualListReactLoom = LoomReact.make({
  title: "Virtual List",
  args: { label: "Rows", count: 10000, itemSize: 36, initialCount: 20 },
  render: (args, update) => (
    <VirtualListReact
      label={args.label}
      count={args.count}
      itemSize={args.itemSize}
      initialCount={args.initialCount}
      onRangeChange={() => update({})}
      renderItem={(index) => <span>{`Row ${index + 1}`}</span>}
    />
  ),
  scenarios: {
    "scrolls to row 500": [
      (root: HTMLElement) => root.querySelector<HTMLElement>('[aria-label="Rows"]')?.scrollTo({ top: 36 * 499 })
    ],
    "scrolls down and back": [
      (root: HTMLElement) => root.querySelector<HTMLElement>('[aria-label="Rows"]')?.scrollTo({ top: 36 * 200 }),
      (root: HTMLElement) => root.querySelector<HTMLElement>('[aria-label="Rows"]')?.scrollTo({ top: 0 })
    ]
  }
})

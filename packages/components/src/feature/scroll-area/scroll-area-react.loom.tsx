import * as LoomReact from "@weft/loom/loom-react"
import { ScrollAreaReact } from "./scroll-area-react.component.tsx"

export const ScrollAreaReactLoom = LoomReact.make({
  title: "Scroll Area",
  args: { label: "Releases", maxHeight: "12rem", bare: false, count: 30 },
  render: (args) => (
    <ScrollAreaReact label={args.label} maxHeight={args.maxHeight} bare={args.bare}>
      {Array.from({ length: args.count }, (_, index) => (
        <p key={index}>{`v0.${args.count - index}.0: fixes and small improvements`}</p>
      ))}
    </ScrollAreaReact>
  ),
  scenarios: {
    "scrolls down": {
      args: {},
      quiet: true,
      steps: [(root: HTMLElement) => root.querySelector<HTMLElement>('[aria-label="Releases"]')?.scrollTo({ top: 240 })]
    },
    "scrolls to the end and back": {
      args: {},
      quiet: true,
      steps: [
        (root: HTMLElement) => root.querySelector<HTMLElement>('[aria-label="Releases"]')?.scrollTo({ top: 100000 }),
        (root: HTMLElement) => root.querySelector<HTMLElement>('[aria-label="Releases"]')?.scrollTo({ top: 0 })
      ]
    }
  }
})

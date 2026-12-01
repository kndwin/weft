import * as LoomReact from "@weft/loom/loom-react"
import type { ComponentProps } from "react"
import { SectionReact } from "./section-react.component.tsx"

type SectionProps = ComponentProps<typeof SectionReact>

export const SectionReactLoom = LoomReact.make({
  title: "Section",
  args: {
    surface: "card" as SectionProps["surface"],
    pad: "4" as SectionProps["pad"],
    gap: "2" as SectionProps["gap"],
    divided: false,
    items: ["Title", "A line of body text", "Another line"]
  },
  render: (args) => (
    <SectionReact as="div" surface={args.surface} pad={args.pad} gap={args.gap} divided={args.divided}>
      {args.items.map((item) => (
        <div key={item}>{item}</div>
      ))}
    </SectionReact>
  ),
  scenarios: {}
})

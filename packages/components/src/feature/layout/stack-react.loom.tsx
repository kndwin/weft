import * as LoomReact from "@weft/loom/loom-react"
import type { ComponentProps } from "react"
import { StackItemReact, StackReact } from "./stack-react.component.tsx"

type StackProps = ComponentProps<typeof StackReact>

const box = { padding: "12px", borderRadius: "6px", background: "rgba(127,127,127,0.18)" }

export const StackReactLoom = LoomReact.make({
  title: "Stack",
  args: {
    direction: "row" as StackProps["direction"],
    gap: "3" as StackProps["gap"],
    align: "center" as StackProps["align"],
    justify: "start" as StackProps["justify"],
    wrap: false,
    grow: true,
    items: ["Grows", "Two", "Three"]
  },
  render: (args) => (
    <StackReact direction={args.direction} gap={args.gap} align={args.align} justify={args.justify} wrap={args.wrap}>
      {args.items.map((item, index) => (
        <StackItemReact key={item} style={box} grow={args.grow && index === 0}>
          {item}
        </StackItemReact>
      ))}
    </StackReact>
  ),
  scenarios: {}
})

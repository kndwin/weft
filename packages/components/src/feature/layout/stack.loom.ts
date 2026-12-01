import * as Loom from "@weft/loom/loom"
import { Stack, StackItem } from "./stack.component.ts"

const box = "padding:12px;border-radius:6px;background:rgba(127,127,127,0.18)"

export const StackLoom = Loom.make({
  title: "Stack",
  args: {
    direction: "row",
    gap: "3",
    align: "center",
    justify: "start",
    wrap: false,
    grow: true,
    items: ["Grows", "Two", "Three"]
  },
  render: (h, args) =>
    Stack(h.div, {
      direction: args.direction,
      gap: args.gap,
      align: args.align,
      justify: args.justify,
      wrap: args.wrap
    }).children(
      ...args.items.map((item, index) =>
        StackItem(h.div.attr("style", box), { grow: args.grow && index === 0 }).children(item)
      )
    ),
  scenarios: {}
})

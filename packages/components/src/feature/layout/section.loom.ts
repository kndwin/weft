import * as Loom from "@weft/loom/Loom"
import { Section } from "./section.component.ts"

export const SectionLoom = Loom.make({
  title: "Section",
  args: {
    surface: "card",
    pad: "4",
    gap: "2",
    divided: false,
    items: ["Title", "A line of body text", "Another line"]
  },
  render: (h, args) =>
    Section(h.div, { surface: args.surface, pad: args.pad, gap: args.gap, divided: args.divided }).children(
      ...args.items.map((item) => h.div.children(item))
    ),
  scenarios: {}
})

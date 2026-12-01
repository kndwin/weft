import * as Loom from "@weft/loom/Loom"
import { Grid, GridSpan } from "./grid.component.ts"

const cell = "padding:12px;border-radius:6px;background:rgba(127,127,127,0.18)"

export const GridLoom = Loom.make({
  title: "Grid",
  args: {
    columns: "3",
    gap: "2",
    stack: false,
    span: "2",
    items: ["One", "Two", "Three", "Four", "Five", "Six"]
  },
  render: (h, args) =>
    Grid(h.div, { columns: args.columns, gap: args.gap, stack: args.stack }).children(
      GridSpan(h.div.attr("style", cell), { span: args.span }).children(`Spans ${args.span}`),
      ...args.items.map((item) => h.div.attr("style", cell).children(item))
    ),
  scenarios: {}
})

import * as LoomReact from "@weft/loom/loom-react"
import type { ComponentProps } from "react"
import { GridReact, GridSpanReact } from "./grid-react.component.tsx"

const cell = { padding: "12px", borderRadius: "6px", background: "rgba(127,127,127,0.18)" }

export const GridReactLoom = LoomReact.make({
  title: "Grid",
  args: {
    columns: "3" as ComponentProps<typeof GridReact>["columns"],
    gap: "2" as ComponentProps<typeof GridReact>["gap"],
    stack: false,
    span: "2" as ComponentProps<typeof GridSpanReact>["span"],
    items: ["One", "Two", "Three", "Four", "Five", "Six"]
  },
  render: (args) => (
    <GridReact columns={args.columns} gap={args.gap} stack={args.stack}>
      <GridSpanReact style={cell} span={args.span}>{`Spans ${args.span}`}</GridSpanReact>
      {args.items.map((item) => (
        <div key={item} style={cell}>
          {item}
        </div>
      ))}
    </GridReact>
  ),
  scenarios: {}
})

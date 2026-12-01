import * as Loom from "@weft/loom/Loom"
import { Center } from "./center.component.ts"

export const CenterLoom = Loom.make({
  title: "Center",
  args: { fill: true, label: "Always in the middle", height: "16rem" },
  render: (h, args) =>
    h.div
      .attr("style", `height:${args.height};border:1px dashed rgba(127,127,127,0.5);border-radius:8px`)
      .children(
        Center(h.div, { fill: args.fill }).children(
          h.div
            .attr("style", "padding:12px 16px;border-radius:6px;background:rgba(127,127,127,0.18)")
            .children(args.label)
        )
      ),
  scenarios: {}
})

import * as Loom from "@weft/loom/loom"
import { Layout, LayoutContent, LayoutFooter, LayoutHeader, LayoutPanel } from "./layout.component.ts"

export const LayoutLoom = Loom.make({
  title: "Layout",
  args: {
    side: "start",
    flush: false,
    header: "Header",
    panel: "Panel",
    content: "Content",
    footer: "Footer"
  },
  render: (h, args) =>
    Layout(h.div)
      .attr("style", "min-height:16rem;width:100%")
      .children(
        LayoutHeader(h.header).children(args.header),
        LayoutPanel(h.nav, { side: args.side, flush: args.flush }).children(args.panel),
        LayoutContent(h.main).children(args.content),
        LayoutFooter(h.footer).children(args.footer)
      ),
  scenarios: {}
})

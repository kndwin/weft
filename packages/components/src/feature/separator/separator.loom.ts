import * as Loom from "@weft/loom/Loom"
import { Separator } from "./separator.component.ts"

const layouts = {
  horizontal: "display:flex;flex-direction:column;gap:12px",
  vertical: "display:flex;gap:12px;height:48px;align-items:center"
}

export const SeparatorLoom = Loom.make({
  title: "Separator",
  args: { orientation: "horizontal", decorative: false, before: "Docs", after: "Themes" },
  render: (h, args) =>
    h.div
      .attr("style", layouts[args.orientation])
      .children(
        h.span.children(args.before),
        Separator(h, { orientation: args.orientation, decorative: args.decorative }),
        h.span.children(args.after)
      ),
  scenarios: {
    vertical: { args: { orientation: "vertical" }, quiet: true, steps: [] }
  }
})

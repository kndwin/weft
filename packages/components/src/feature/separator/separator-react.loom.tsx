import * as LoomReact from "@weft/loom/loom-react"
import type { CSSProperties } from "react"
import { SeparatorReact } from "./separator-react.component.tsx"

const layouts: Record<"horizontal" | "vertical", CSSProperties> = {
  horizontal: { display: "flex", flexDirection: "column", gap: "12px" },
  vertical: { display: "flex", gap: "12px", height: "48px", alignItems: "center" }
}

export const SeparatorReactLoom = LoomReact.make({
  title: "Separator",
  args: {
    orientation: "horizontal" as "horizontal" | "vertical",
    decorative: false,
    before: "Docs",
    after: "Themes"
  },
  render: (args) => (
    <div style={layouts[args.orientation]}>
      <span>{args.before}</span>
      <SeparatorReact orientation={args.orientation} decorative={args.decorative} />
      <span>{args.after}</span>
    </div>
  ),
  scenarios: {
    vertical: { args: { orientation: "vertical" }, quiet: true, steps: [] }
  }
})

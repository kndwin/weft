import * as LoomReact from "@weft/loom/loom-react"
import { CenterReact } from "./center-react.component.tsx"

export const CenterReactLoom = LoomReact.make({
  title: "Center",
  args: { fill: true, label: "Always in the middle", height: "16rem" },
  render: (args) => (
    <div style={{ height: args.height, border: "1px dashed rgba(127,127,127,0.5)", borderRadius: "8px" }}>
      <CenterReact fill={args.fill}>
        <div style={{ padding: "12px 16px", borderRadius: "6px", background: "rgba(127,127,127,0.18)" }}>
          {args.label}
        </div>
      </CenterReact>
    </div>
  ),
  scenarios: {}
})

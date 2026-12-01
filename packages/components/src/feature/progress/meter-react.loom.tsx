import * as LoomReact from "@weft/loom/loom-react"
import { MeterReact } from "./meter-react.component.tsx"

export const MeterReactLoom = LoomReact.make({
  title: "Meter",
  args: { label: "Storage", value: 72, max: 100, valueText: "7.2 of 10 GB" },
  render: (args) => <MeterReact label={args.label} value={args.value} max={args.max} valueText={args.valueText} />,
  scenarios: {}
})

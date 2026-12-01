import * as LoomReact from "@weft/loom/loom-react"
import { ProgressReact } from "./progress-react.component.tsx"

export const ProgressReactLoom = LoomReact.make({
  title: "Progress",
  args: { label: "Uploading", value: 40, max: 100, valueText: "4 of 10 files" },
  render: (args) => <ProgressReact label={args.label} value={args.value} max={args.max} valueText={args.valueText} />,
  scenarios: {}
})

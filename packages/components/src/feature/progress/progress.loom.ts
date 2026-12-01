import * as Loom from "@weft/loom/Loom"
import { Progress } from "./progress.component.ts"

export const ProgressLoom = Loom.make({
  title: "Progress",
  args: { label: "Uploading", value: 40, max: 100, valueText: "4 of 10 files" },
  render: (h, args) => Progress(h, args),
  scenarios: {}
})

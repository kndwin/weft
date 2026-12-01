import * as Loom from "@weft/loom/Loom"
import { Meter } from "./meter.component.ts"

export const MeterLoom = Loom.make({
  title: "Meter",
  args: { label: "Storage", value: 72, max: 100, valueText: "7.2 of 10 GB" },
  render: (h, args) => Meter(h, args),
  scenarios: {}
})

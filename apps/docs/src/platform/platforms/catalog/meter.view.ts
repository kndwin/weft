import { MeterNative } from "@weft/components/meter-native"
import { MeterTui } from "@weft/components/meter-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "progress",
  layout: "column",
  showcase: [
    { label: "Storage", value: 72, valueText: "7.2 of 10 GB" },
    { label: "Battery", value: 18 }
  ],
  tui: {
    component: "MeterTui",
    module: "meter-tui",
    render: (h, look, props) => MeterTui(h, look as never, props as never)
  },
  native: {
    component: "MeterNative",
    module: "meter-native",
    render: (h, look, props) => MeterNative(h, look as never, props as never)
  }
}

import { SliderNative } from "@weft/components/slider-native"
import { SliderTui } from "@weft/components/slider-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "slider",
  layout: "column",
  interact: { kind: "range" },
  showcase: [
    { label: "Volume", value: 40 },
    { label: "Brightness", value: 75, focused: true },
    { label: "Balance", value: 50, disabled: true }
  ],
  tui: {
    component: "SliderTui",
    module: "slider-tui",
    render: (h, look, props) => SliderTui(h, look as never, props as never)
  },
  native: {
    component: "SliderNative",
    module: "slider-native",
    render: (h, look, props) => SliderNative(h, look as never, props as never)
  }
}

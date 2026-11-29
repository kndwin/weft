import { NumberFieldNative } from "@weft/components/number-field-native"
import { NumberFieldTui } from "@weft/components/number-field-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "number-field",
  layout: "column",
  showcase: [
    { label: "Quantity", value: 2, min: 0, max: 99 },
    { label: "Guests", value: 4, min: 1, max: 12, focused: "input" },
    { label: "Seats", value: 0, min: 0, max: 8, focused: "increment" },
    { label: "Copies", value: 1, min: 1, disabled: true }
  ],
  tui: {
    component: "NumberFieldTui",
    module: "number-field-tui",
    render: (h, look, props) => NumberFieldTui(h, look as never, props as never)
  },
  native: {
    component: "NumberFieldNative",
    module: "number-field-native",
    render: (h, look, props) => NumberFieldNative(h, look as never, props as never)
  }
}

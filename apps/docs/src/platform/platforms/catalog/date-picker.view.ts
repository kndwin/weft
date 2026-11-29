import { DatePickerNative } from "@weft/components/date-picker-native"
import { DatePickerTui } from "@weft/components/date-picker-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "date-field",
  layout: "row",
  showcase: [
    { label: "Check-in", value: "2026-11-18", month: "2026-11", today: "2026-11-12", locale: "en-US", focused: true },
    {
      label: "Departure",
      value: "2026-11-18",
      month: "2026-11",
      today: "2026-11-12",
      locale: "en-US",
      open: true,
      highlighted: "2026-11-18"
    }
  ],
  tui: {
    component: "DatePickerTui",
    module: "date-picker-tui",
    render: (h, look, props) => DatePickerTui(h, look as never, props as never)
  },
  native: {
    component: "DatePickerNative",
    module: "date-picker-native",
    render: (h, look, props) => DatePickerNative(h, look as never, props as never)
  }
}

import { RangeCalendarNative } from "@weft/components/range-calendar-native"
import { RangeCalendarTui } from "@weft/components/range-calendar-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "calendar",
  layout: "row",
  showcase: [
    { month: "2026-11", value: { start: "2026-11-14", end: "2026-11-19" }, today: "2026-11-12", locale: "en-US" }
  ],
  tui: {
    component: "RangeCalendarTui",
    module: "range-calendar-tui",
    render: (h, look, props) => RangeCalendarTui(h, look as never, props as never)
  },
  native: {
    component: "RangeCalendarNative",
    module: "range-calendar-native",
    render: (h, look, props) => RangeCalendarNative(h, look as never, props as never)
  }
}

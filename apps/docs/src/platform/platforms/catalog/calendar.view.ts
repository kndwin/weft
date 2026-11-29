import { CalendarNative } from "@weft/components/calendar-native"
import { CalendarTui } from "@weft/components/calendar-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "calendar",
  layout: "row",
  showcase: [{ month: "2026-11", value: "2026-11-18", today: "2026-11-12", focused: "2026-11-18", locale: "en-US" }],
  tui: {
    component: "CalendarTui",
    module: "calendar-tui",
    render: (h, look, props) => CalendarTui(h, look as never, props as never)
  },
  native: {
    component: "CalendarNative",
    module: "calendar-native",
    render: (h, look, props) => CalendarNative(h, look as never, props as never)
  }
}

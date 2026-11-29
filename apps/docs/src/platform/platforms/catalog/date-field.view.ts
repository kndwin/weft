import { DateFieldNative } from "@weft/components/date-field-native"
import { DateFieldTui } from "@weft/components/date-field-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "date-field",
  layout: "column",
  showcase: [
    { label: "Start date", value: "2026-11-29", locale: "en-US" },
    { label: "Due date", value: "2026-12-04", locale: "en-US", segment: "day" },
    { label: "Birthday", value: null, locale: "en-GB" },
    { label: "Expiry", value: "2027-01-31", locale: "en-US", disabled: true }
  ],
  tui: {
    component: "DateFieldTui",
    module: "date-field-tui",
    render: (h, look, props) => DateFieldTui(h, look as never, props as never)
  },
  native: {
    component: "DateFieldNative",
    module: "date-field-native",
    render: (h, look, props) => DateFieldNative(h, look as never, props as never)
  }
}
